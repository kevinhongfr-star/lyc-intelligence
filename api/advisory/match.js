// /api/advisory/match — situation → advisors, with named evidence.
//
// POST body: { company, title, decision, context, outcome }
//
// Returns a match report. Two layers:
//   1. deterministic retrieval + scoring (works with no AI at all)
//   2. DeepSeek only extracts signals and writes one grounded sentence per match
//
// No secret leaves the server. Nothing the caller types is stored here.

import { COUNCIL } from './council.js';

const SB_URL = process.env.SUPABASE_URL || '';
const SB_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SERVICE_KEY || '';
const DS_KEY = process.env.DEEPSEEK_API_KEY || '';
const DS_BASE = (process.env.DEEPSEEK_BASE_URL || 'https://api.deepseek.com/v1').replace(/\/$/, '');
const DS_MODEL = process.env.DEEPSEEK_MODEL || 'deepseek-chat';

const CITY_GROUP = {
  Shanghai: 'Shanghai', Beijing: 'Beijing', Shenzhen: 'Shenzhen', Guangzhou: 'Guangzhou',
  Hangzhou: 'Hangzhou', Suzhou: 'Suzhou', Hongkong: 'Hong Kong', 'Hong Kong': 'Hong Kong'
};

const FN = [
  ['ceo', /\b(ceo|chief executive|president|managing director|general manager|country manager|partner|founder|owner)\b/i],
  ['finance', /\b(cfo|finance|financial|treasurer|controller|audit)\b/i],
  ['commercial', /\b(cmo|sales|commercial|marketing|revenue|business development|growth)\b/i],
  ['operations', /\b(coo|operations|supply chain|manufacturing|plant|production|procurement|quality)\b/i],
  ['people', /\b(chro|hr|human resources|people|talent|organi[sz]ation)\b/i],
  ['technology', /\b(cto|cio|ciso|technology|digital|data|it |engineer|r&d|product)\b/i]
];

const fnOf = (headline = '') => {
  for (const [k, re] of FN) if (re.test(headline)) return k;
  return 'other';
};

const norm = s => (s || '').toLowerCase();

const STOP = new Set(('a an the and or of for to in on at by with from as is are was were be been being this that these those i we you they he she it my our your their '
  + 'what which who whom when where why how not no yes do does did doing have has had having will would can could should may might must about into over under again further '
  + 'then once here there all any both each few more most other some such only own same so than too very just dont dont now new need needs want wants think thinking '
  + 'decision decide deciding company team teams people problem problems issue issues help helps really quite much many').split(/\s+/));

const tokens = s => Array.from(new Set(norm(s).replace(/[^a-z0-9\s&+#-]/g, ' ').split(/\s+/).filter(w => w.length > 2 && !STOP.has(w))));

const wordsOf = o => tokens([o.s, o.ctx, o.prob, o.did, (o.tags || []).join(' ')].join(' '));
const WSET = new Map(COUNCIL.map(o => [o.id, new Set(wordsOf(o))]));

// ── bench cache (warm invocations reuse it) ────────────────────────────────
let BENCH = { at: 0, rows: [] };
const BENCH_TTL = 1000 * 60 * 30;

async function sb(path, headers = {}) {
  const r = await fetch(SB_URL.replace(/\/$/, '') + '/rest/v1/' + path, {
    headers: { apikey: SB_KEY, Authorization: 'Bearer ' + SB_KEY, ...headers }
  });
  if (!r.ok) throw new Error('supabase ' + r.status + ' ' + (await r.text()).slice(0, 120));
  return r.json();
}

async function loadBench() {
  if (BENCH.rows.length && Date.now() - BENCH.at < BENCH_TTL) return BENCH.rows;
  const senior = '&or=(headline.ilike.*director*,headline.ilike.*chief*,headline.ilike.*head%20of*,headline.ilike.*vp*,headline.ilike.*vice%20president*,headline.ilike.*partner*,headline.ilike.*president*,headline.ilike.*general%20manager*)';
  const page = i => sb('lyc_candidate_full?select=headline,city,location&location=ilike.*china*&limit=1000&offset=' + (i * 1000) + senior);
  const pages = await Promise.all([page(0), page(1), page(2)]).catch(() => []);
  const out = pages.flat();
  const clean = out.filter(r => {
    const h = r.headline || '';
    if (!h || h.includes('?')) return false;
    if (/(self[- ]employed|freelance|student|intern\b)/i.test(h)) return false;
    return true;
  });
  const rows = clean.map(r => ({
    role: (r.headline || '').split(/ at | - | \| |, /)[0].trim().slice(0, 60),
    city: CITY_GROUP[(r.city || '').trim()] || CITY_GROUP[(r.location || '').split(',')[0].trim()] || 'Elsewhere in China',
    fn: fnOf(r.headline)
  }));
  BENCH = { at: Date.now(), rows };
  return rows;
}

// ── model ──────────────────────────────────────────────────────────────────
const EXTRACT_SYS = `You are a research analyst at an executive search firm in Hong Kong. You read a client's description of a business situation and extract structured signals.

Return ONE JSON object, no prose, no markdown:
{
  "functions": [ up to 4 of: "ceo","finance","commercial","operations","people","technology","other" ],
  "problems": [ 2-5 short lowercase phrases, the actual business problems, e.g. "post-merger integration","succession bench","pricing pressure from local competitors" ],
  "sectors": [ up to 3 lowercase words, e.g. "industrial","software","healthcare" ],
  "geographies": [ up to 3, e.g. "china","hong kong","southeast asia" ],
  "stage": "one of: pre-deal, integration, turnaround, growth, restructuring, steady-state, exit",
  "seniority": "one of: board, c-suite, vp, director, manager",
  "readback": "one sentence, max 25 words, restating the decision in the client's own terms. No advice."
}

Rules: use only what the client wrote. Never invent a sector or a problem that is not implied. If the client is vague, return fewer signals, not guesses.`;

const WHY_SYS = `You write match reasons for an executive search firm. Each reason must be one sentence, max 16 words, and must cite something specific that is given to you: a number, a market, a function, a decision. No adjectives about the advisor. No claims that are not in the provided fields. No score, no percent, no "strong fit". Start with the substance, not with "This advisor". Never use the word "function" — say "chief executive", "finance", "commercial", "operations", "people" or "technology" leads. Never use a code like ceo or people in lower case.

Return ONE JSON object: {"reasons": {"<key>": "<sentence>"}}`;

async function dsJson(system, user, { maxTokens = 500, temperature = 0.2 } = {}) {
  const r = await fetch(DS_BASE + '/chat/completions', {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + DS_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: DS_MODEL, temperature, max_tokens: maxTokens,
      response_format: { type: 'json_object' },
      messages: [{ role: 'system', content: system }, { role: 'user', content: user }]
    })
  });
  if (!r.ok) throw new Error('deepseek ' + r.status + ' ' + (await r.text()).slice(0, 140));
  const j = await r.json();
  const txt = j?.choices?.[0]?.message?.content || '{}';
  return JSON.parse(txt);
}

function fallbackSignals(text) {
  const t = norm(text);
  const functions = FN.filter(([, re]) => re.test(text)).map(([k]) => k);
  const problems = [];
  const hints = [['integration', 'post-merger integration'], ['merger', 'post-merger integration'], ['acquisition', 'post-merger integration'],
    ['succession', 'succession bench'], ['turnaround', 'turnaround'], ['restructur', 'restructuring'],
    ['pricing', 'pricing pressure'], ['talent', 'talent retention'], ['retention', 'talent retention'],
    ['governance', 'governance'], ['board', 'board effectiveness'], ['growth', 'growth'], ['china', 'china operating model'],
    ['competitor', 'local competition'], ['digital', 'digital transformation'], ['cost', 'cost base'], ['hiring', 'senior hiring']];
  hints.forEach(([k, label]) => { if (t.includes(k) && !problems.includes(label)) problems.push(label); });
  return {
    functions: functions.length ? functions : ['ceo'],
    problems: problems.slice(0, 4),
    sectors: [], geographies: t.includes('china') ? ['china'] : [], stage: 'steady-state', seniority: 'c-suite', readback: ''
  };
}

function scoreCouncil(o, sig, raw) {
  const w = WSET.get(o.id) || new Set();
  const hits = [];
  const push = label => { if (label && !hits.includes(label)) hits.push(label); };

  sig.functions.forEach(f => {
    const re = FN.find(([k]) => k === f);
    if (re && re[1].test(o.s + ' ' + o.ctx + ' ' + o.did)) push('function: ' + f);
  });
  sig.problems.forEach(p => {
    const parts = tokens(p);
    if (parts.some(x => w.has(x))) push('problem: ' + p);
  });
  sig.sectors.forEach(s => { if ((WSET.get(o.id) || new Set()).has(s)) push('sector: ' + s); });
  sig.geographies.forEach(g => { if (norm(o.ctx).includes(g) || g === 'china' && /china/i.test(o.ctx)) push('market: ' + g); });
  if (sig.stage && norm(o.s + ' ' + o.ctx + ' ' + o.prob).includes(sig.stage.split('-').pop())) push('stage: ' + sig.stage);
  (o.tags || []).forEach(t => { if (tokens(raw).includes(t)) push('tag: ' + t); });

  return { o, hits, score: hits.length };
}

function scoreClusters(rows, sig, raw) {
  const key = sig.functions.length ? sig.functions : ['ceo'];
  const wanted = key.filter(k => k !== 'other');
  const text = norm(raw);
  const named = ['Shanghai', 'Beijing', 'Shenzhen', 'Guangzhou', 'Suzhou', 'Hangzhou', 'Hong Kong'].filter(c => text.includes(norm(c)));
  const cityPref = sig.geographies.map(g => g.toLowerCase());
  const bucket = new Map();
  rows.forEach(r => {
    const k = r.role + '|' + r.city;
    const e = bucket.get(k) || { role: r.role, city: r.city, fn: r.fn, count: 0 };
    e.count++; bucket.set(k, e);
  });
  const out = [];
  for (const e of bucket.values()) {
    let s = 0;
    if (wanted.includes(e.fn)) s += 4;
    if (named.length && named.some(c => c === e.city)) s += 4;
    else if (cityPref.some(c => norm(e.city).includes(c) || c.includes(norm(e.city)))) s += 2;
    if (e.city === 'Elsewhere in China') s -= 2;
    if (/^(director|manager|head|chief|vp)$/i.test(e.role)) s -= 2;
    s += Math.min(e.count / 30, 2);
    out.push({ ...e, score: s });
  }
  return out.sort((a, b) => b.score - a.score || b.count - a.count);
}

const FNLABEL = { ceo: 'C-suite', finance: 'Finance', commercial: 'Commercial', operations: 'Operations', people: 'People', technology: 'Technology', other: 'General management' };
const pretty = h => {
  const [kind, ...rest] = h.split(': ');
  const v = rest.join(': ');
  if (kind === 'function') return FNLABEL[v] || v;
  if (kind === 'problem') return v;
  if (kind === 'market') return v.replace(/^./, c => c.toUpperCase());
  if (kind === 'sector') return v.replace(/^./, c => c.toUpperCase()) + ' sector';
  if (kind === 'stage') return v.replace(/^./, c => c.toUpperCase());
  if (kind === 'tag') return v.replace(/^./, c => c.toUpperCase());
  return v;
};

function coverageOf({ councilHits, matched, total }) {
  const share = total ? matched / total : 0;
  if (councilHits >= 2 && share >= 0.06) return { band: 'deep', label: 'Deep coverage', text: councilHits + ' records on this decision, and ' + matched + ' operators in the same function and cities.' };
  if (councilHits >= 1 && share >= 0.02) return { band: 'some', label: 'Coverage exists', text: councilHits + ' record on this decision, and ' + matched + ' operators who sit in the same function.' };
  if (councilHits >= 1 || matched >= 20) return { band: 'thin', label: 'Thin coverage', text: 'One record is close, but the bench is shallow here. We would introduce carefully rather than quickly.' };
  return { band: 'none', label: 'No record on this', text: 'Nothing in the Council or the bench sits close to this. We would say so rather than improvise a name.' };
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method === 'OPTIONS') { res.status(204).end(); return; }
  if (req.method !== 'POST') { res.status(405).json({ ok: false, error: 'POST only' }); return; }

  const b = typeof req.body === 'string' ? (() => { try { return JSON.parse(req.body); } catch { return {}; } })() : (req.body || {});
  const company = String(b.company || '').slice(0, 120);
  const title = String(b.title || '').slice(0, 120);
  const decision = String(b.decision || '').slice(0, 1200);
  const context = String(b.context || '').slice(0, 600);
  const outcome = String(b.outcome || '').slice(0, 600);

  if (decision.trim().length < 12) {
    res.status(400).json({ ok: false, error: 'Tell us the decision in a sentence — at least a dozen characters.' });
    return;
  }

  const raw = [company, title, decision, context, outcome].filter(Boolean).join('\n');
  const t0 = Date.now();
  const benchPromise = loadBench().catch(() => null);
  let ai = true;
  let sig;
  try {
    sig = await dsJson(EXTRACT_SYS, `Client says:\n${raw}`, { maxTokens: 420 });
    if (!sig || !Array.isArray(sig.functions)) throw new Error('bad shape');
  } catch (e) {
    ai = false;
    sig = fallbackSignals(raw);
  }
  sig.problems = (sig.problems || []).slice(0, 5);
  sig.functions = (sig.functions || []).slice(0, 4);

  // ── council ──────────────────────────────────────────────────────────────
  const scored = COUNCIL.map(o => scoreCouncil(o, sig, raw)).sort((a, b2) => b2.score - a.score);
  const council = scored.slice(0, 3).filter(x => x.score > 0);
  const weakCouncil = scored.slice(0, 3).filter(x => x.score === 0);

  // ── bench ─────────────────────────────────────────────────────────────────
  let rows = [];
  let benchError = null;
  try {
    const loaded = await benchPromise;
    if (loaded) rows = loaded; else benchError = 'bench unavailable';
  } catch (e) { benchError = 'bench unavailable'; }
  const clusters = scoreClusters(rows, sig, raw).slice(0, 5);
  const benchTotal = rows.length;
  const matchedCount = clusters.reduce((n, c) => n + c.count, 0);
  const coverage = coverageOf({ councilHits: council.length, matched: matchedCount, total: benchTotal });

  // ── reasons, grounded in the fields above ─────────────────────────────────
  const reasonInput = {
    client: { decision, context, outcome, title },
    signals: sig,
    candidates: council.map(({ o, hits }) => ({
      key: 'c' + o.id, session: o.s, context: o.ctx, problem: (o.prob || '').slice(0, 220),
      did: (o.did || '').slice(0, 220), matched: hits
    })).concat(clusters.map((c, i) => ({
      key: 'b' + i, role: c.role, city: c.city, count: c.count, matched: [FNLABEL[c.fn] || c.fn, c.city]
    })))
  };

  let reasons = {};
  if (ai) {
    try {
      const out = await dsJson(WHY_SYS, JSON.stringify(reasonInput), { maxTokens: 460, temperature: 0.3 });
      reasons = out.reasons || {};
    } catch (e) { reasons = {}; }
  }

  const councilOut = (council.length ? council : weakCouncil.slice(0, 3)).map(({ o, hits }) => ({
    id: String(o.id), n: o.n, s: o.s, ctx: o.ctx, p: o.p,
    matched: hits.filter(h => h.startsWith('problem')).slice(0, 2).map(pretty)
      .concat(hits.filter(h => h.startsWith('market')).slice(0, 1).map(pretty))
      .concat(hits.filter(h => h.startsWith('sector')).slice(0, 1).map(pretty))
      .concat(hits.filter(h => h.startsWith('function')).slice(0, 1).map(pretty)),
    why: reasons['c' + o.id] || (hits.length
      ? `${o.ctx.replace(/^./, c => c.toUpperCase())} — ${hits.slice(0, 3).map(pretty).join(', ')}.`
      : 'No signal matched this record; shown because the bench is thin here.')
  }));

  const benchOut = clusters.map((c, i) => ({
    role: c.role, city: c.city, count: c.count, fn: c.fn,
    why: reasons['b' + i] || `${c.count} ${c.role.toLowerCase()}${c.count > 1 ? 's' : ''} in ${c.city}, in the same part of the business you described.`
  }));

  // ── chart data: city × function matrix for the bubble map ─────────────────
  const bucket = new Map();
  rows.forEach(r => {
    const k = r.city + '|' + r.fn;
    bucket.set(k, (bucket.get(k) || 0) + 1);
  });
  const cities = {};
  bucket.forEach((n, k) => { const [city, fn] = k.split('|'); (cities[city] = cities[city] || {})[fn] = n; });

  res.status(200).json({
    ok: true,
    ai,
    ms: Date.now() - t0,
    signals: sig,
    council: councilOut,
    bench: benchOut,
    benchTotal,
    matchedCount,
    coverage,
    charts: {
      functions: ['ceo', 'finance', 'commercial', 'operations', 'people', 'technology', 'other'],
      cities: Object.fromEntries(Object.entries(cities).sort((a, b2) => Object.values(b2[1]).reduce((x, y) => x + y, 0) - Object.values(a[1]).reduce((x, y) => x + y, 0)).slice(0, 8)),
      benchError
    },
    privacy: 'Nothing you typed is stored. We sign an NDA before any advisor name is released.'
  });
}

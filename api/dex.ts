/**
 * DEX AI · the candidate door.
 *
 * One route, three functions, spoken by the page as if it were Supabase:
 *   dex_open_link   a personal link  -> { ok, session, person, role }
 *   dex_resume      a saved session  -> { ok, person, role }
 *   dex_save        a candidate's own edits -> { ok, saved_at }
 *
 * It runs on the server, so the service key never reaches the browser and no
 * table has to be created: identity is a signed token, the person is a row in
 * contacts, the role content is the object below. Nothing here reads or writes
 * anything that did not already exist before this file.
 */

import crypto from 'node:crypto';

type Json = Record<string, any>;

const SB = process.env.SUPABASE_URL || 'https://rnnlteyqmtxkzllbohuu.supabase.co';
const KEY =
  process.env.SUPABASE_SERVICE_ROLE_KEY ||
  process.env.SUPABASE_SERVICE_KEY ||
  '';
const SECRET = process.env.DEX_LINK_SECRET || KEY;

/* ------------------------------------------------------------------ roles */

const ROLES: Record<string, Json> = {
  atheneum: {
    mandate_key: 'atheneum',
    mandate_id: '8a87706a-bbc9-44a9-93c5-e50854304c6e',
    client: 'Atheneum',
    title: 'Research Manager, Life Sciences',
    loc: 'Shanghai · expert network research',
    logo: '/atheneum-logo.jpg',
    line: 'You would run life-sciences research delivery from Shanghai for clients in North America, Europe and Asia — their requests, your team, your standard.',
    about: [
      'Atheneum runs a research arm that answers client questions by interviewing specialists — work where the value sits in who you can reach, how well you run the conversation, and how clearly you write up what they told you. That arm is rebuilding its senior layer in Shanghai, and this is the first of two manager seats.',
      'The function has been run from Berlin with a small team. It is being rebuilt closer to the clients it serves in Asia, so whoever takes this seat shapes how it works rather than inheriting a finished department. That is the reason the role is interesting, and also the reason it is not for everyone.',
      'Before any CV of yours goes to the client, you get the name and a conversation. Nothing about you has been sent ahead of that.',
    ],
    brief: [
      'The queue. Requests land from three regions. You scope the ask, set the timeline, allocate the team, and hold the promise date across several live projects at once. When a brief is wrong you say so before the work starts, not after.',
      'The team. You lead researchers, project managers and moderators across time zones: allocation, quality, development and cover. You set the standard, and that standard is what the client ends up experiencing.',
      'The clients. You are the senior contact on live work: challenge a brief that is wrong, report progress without being chased, present the findings and take the questions. This is delivery leadership, not sales.',
      'The output. You moderate the expert-panel interviews at the centre of each study and own what the client receives — the synthesis, the written report, the deck. Clear, sourced, defensible, on time.',
    ],
    need: [
      'Four to eight years in qualitative research delivery, as a research manager or senior researcher inside a qualitative agency, a research or knowledge centre in consulting, or an in-house insights team.',
      'Moderation of senior specialists, not only consumers or patients.',
      'You have owned the report, not just the fieldwork behind it.',
      'Team leadership across geographies and time zones, with the scheduling discipline that implies.',
      'Life-science literacy, or a record of picking up a new sector quickly.',
      'Bilingual Chinese and English, credible with senior clients in both.',
    ],
    send: [
      'A CV in English, the version you would want a client to read.',
      'Where you are now, and how many years you have run delivery rather than attended it.',
      'One study you ran end to end, and what you personally did on it.',
      'What would make you consider a move — the honest version.',
      'No salary history is asked for. The package is discussed on the call.',
    ],
    practicalities: [
      'Base plus bonus; the package is discussed at the first call.',
      'The client is named on the first call, before any CV is shared.',
      'Grade and title are confirmed with the client before any offer conversation.',
      'The four-to-eight year band is LYC\'s recommendation, not a figure the client has published.',
    ],
  },
};

/* --------------------------------------------------------------- signing  */

function b64url(buf: Buffer): string {
  return buf.toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function sign(payload: Json): string {
  const body = b64url(Buffer.from(JSON.stringify(payload)));
  const mac = b64url(crypto.createHmac('sha256', SECRET).update(body).digest()).slice(0, 32);
  return body + '.' + mac;
}

function verify(token: string | null | undefined, kind: string): Json | null {
  if (!token || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const mac = b64url(crypto.createHmac('sha256', SECRET).update(parts[0]).digest()).slice(0, 32);
  if (mac !== parts[1]) return null;
  let payload: Json;
  try {
    payload = JSON.parse(Buffer.from(parts[0].replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString('utf8'));
  } catch {
    return null;
  }
  if (!payload || payload.k !== kind || !payload.c || !payload.m) return null;
  if (payload.x && Date.now() > payload.x) return null;
  return payload;
}

/* ---------------------------------------------------------------- data    */

async function sb(path: string, init?: RequestInit): Promise<any> {
  const res = await fetch(`${SB}/rest/v1/${path}`, {
    ...init,
    headers: {
      apikey: KEY,
      Authorization: `Bearer ${KEY}`,
      'Content-Type': 'application/json',
      Prefer: 'return=representation',
      ...(init?.headers || {}),
    },
  });
  const text = await res.text();
  let body: any = null;
  try { body = text ? JSON.parse(text) : null; } catch { body = text; }
  if (!res.ok) throw new Error(`${res.status} ${body && (body.message || body.hint || body.details) || ''}`.trim());
  return body;
}

const BANDS: Record<string, string> = {
  strong: 'strong',
  green: 'strong',
  fair: 'strong',
  developing: 'developing',
  amber: 'developing',
  'to build': 'to build',
  weak: 'to build',
  red: 'to build',
};

function bandOf(raw: any): string | null {
  const k = String(raw || '').toLowerCase().trim();
  return BANDS[k] || null;
}

async function loadPerson(contactId: string, role: Json) {
  const rows = await sb(
    `contacts?select=id,name,display_name,email,phone,current_title,comp_expected,metadata&id=eq.${contactId}&limit=1`
  );
  if (!rows || !rows.length) return null;
  const c = rows[0];
  const meta: Json = c.metadata || {};
  return {
    contact_id: c.id,
    name: c.display_name || c.name || '',
    email: c.email || '',
    phone: c.phone || '',
    title: c.current_title || '',
    cv: meta.dex_cv || null,
    profile: meta.dex_profile || null,
    meta,
  };
}

async function loadBand(contactId: string, mandateId: string): Promise<{ band: string | null; stage: string | null; row: Json | null }> {
  const rows = await sb(
    `candidate_pipeline?select=id,stage,score_band&contact_id=eq.${contactId}&mandate_id=eq.${mandateId}&limit=1`
  );
  if (rows && rows.length) return { band: bandOf(rows[0].score_band), stage: rows[0].stage || null, row: rows[0] };
  return { band: null, stage: null, row: null };
}

async function attachPipeline(contactId: string, mandateId: string) {
  await sb('candidate_pipeline', {
    method: 'POST',
    body: JSON.stringify({
      contact_id: contactId,
      mandate_id: mandateId,
      stage: 'DEEP',
      list_status: 'active',
      source: 'dex_candidate_app',
    }),
  });
}

function roleOut(role: Json) {
  const { mandate_id, ...rest } = role;
  return rest;
}

function sessionFor(contactId: string, mandateKey: string) {
  return sign({ k: 's', c: contactId, m: mandateKey, x: Date.now() + 1000 * 60 * 60 * 24 * 120 });
}

/* ------------------------------------------------------------- functions */

async function dex_open_link(token: string) {
  const link = verify(token, 'l');
  if (!link) return { ok: false, error: 'link not recognised' };

  const role = ROLES[link.m];
  if (!role) return { ok: false, error: 'unknown role' };

  const person = await loadPerson(link.c, role);
  if (!person) return { ok: false, error: 'person not found' };

  let band = await loadBand(link.c, role.mandate_id);
  if (!band.row) {
    await attachPipeline(link.c, role.mandate_id);
    band = await loadBand(link.c, role.mandate_id);
  }

  const meta: Json = { ...(person.meta || {}) };
  const seen = Number(meta.dex_opens || 0) + 1;
  meta.dex_opens = seen;
  meta.dex_open_first = meta.dex_open_first || new Date().toISOString();
  meta.dex_open_last = new Date().toISOString();
  meta.dex_role = link.m;

  await sb(`contacts?id=eq.${link.c}`, {
    method: 'PATCH',
    body: JSON.stringify({
      metadata: meta,
      last_engaged_at: new Date().toISOString(),
      last_signal_at: new Date().toISOString(),
    }),
  }).catch(() => null);

  return {
    ok: true,
    session: sessionFor(link.c, link.m),
    person: {
      contact_id: person.contact_id,
      name: person.name,
      email: person.email,
      cv: person.cv,
      band: band.band,
    },
    role: roleOut(role),
    stage: band.stage,
  };
}

async function dex_resume(session: string) {
  const s = verify(session, 's');
  if (!s) return { ok: false, error: 'session expired' };
  const role = ROLES[s.m];
  if (!role) return { ok: false, error: 'unknown role' };

  const person = await loadPerson(s.c, role);
  if (!person) return { ok: false, error: 'person not found' };

  const band = await loadBand(s.c, role.mandate_id);

  await sb(`contacts?id=eq.${s.c}`, {
    method: 'PATCH',
    body: JSON.stringify({ last_engaged_at: new Date().toISOString() }),
  }).catch(() => null);

  return {
    ok: true,
    session: sessionFor(s.c, s.m),
    person: {
      contact_id: person.contact_id,
      name: person.name,
      email: person.email,
      cv: person.cv,
      band: band.band,
    },
    role: roleOut(role),
    stage: band.stage,
  };
}

async function dex_save(session: string, profile?: Json, cv?: Json) {
  const s = verify(session, 's');
  if (!s) return { ok: false, error: 'session expired' };

  const rows = await sb(`contacts?select=id,metadata&id=eq.${s.c}&limit=1`);
  if (!rows || !rows.length) return { ok: false, error: 'person not found' };

  const meta: Json = { ...((rows[0].metadata as Json) || {}) };
  if (profile) meta.dex_profile = { ...(meta.dex_profile || {}), ...profile };
  if (cv) meta.dex_cv = cv;
  meta.dex_saved_at = new Date().toISOString();

  const patch: Json = { metadata: meta, last_engaged_at: new Date().toISOString() };
  const name = profile && (profile.name || '').trim();
  if (name) { patch.name = name; patch.display_name = name; }
  if (profile && profile.phone) patch.phone = profile.phone;
  if (profile && profile.now) patch.current_title = profile.now;
  if (profile && profile.comp) patch.comp_expected = profile.comp;

  await sb(`contacts?id=eq.${s.c}`, { method: 'PATCH', body: JSON.stringify(patch) });
  return { ok: true, saved_at: new Date().toISOString() };
}

/* ------------------------------------------------------------- the route */

export default async function handler(req: any, res: any) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');

  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    return res.end();
  }

  try {
    let fn = '';
    let args: Json = {};

    if (req.method === 'POST') {
      let body = req.body;
      if (typeof body === 'string') body = JSON.parse(body || '{}');
      fn = (body && body.fn) || '';
      args = (body && body.args) || {};
    } else {
      fn = String(req.query.fn || 'dex_open_link');
      args = { p_token: req.query.t, p_session: req.query.s };
    }

    let out: Json;
    if (fn === 'dex_open_link') out = await dex_open_link(String(args.p_token || ''));
    else if (fn === 'dex_resume') out = await dex_resume(String(args.p_session || ''));
    else if (fn === 'dex_save') out = await dex_save(String(args.p_session || ''), args.p_profile, args.p_cv);
    else out = { ok: false, error: 'unknown function' };

    res.statusCode = 200;
    return res.end(JSON.stringify(out));
  } catch (e: any) {
    res.statusCode = 200;
    return res.end(JSON.stringify({ ok: false, error: e && e.message ? e.message : 'server error' }));
  }
}

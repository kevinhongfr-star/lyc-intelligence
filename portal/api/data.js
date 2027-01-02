const { clients, isStaff, sb, sbAll, sbPage, readSession, json } = require("../lib/portal");
const { writeIntro, writeProfile } = require("../lib/copy");
// The warm snapshot is optional: it is a fallback for when Supabase is slow, and it is
// deliberately kept out of the repo, so the function must run without it.
let SEED = {};
try { SEED = require("./seed.json"); } catch (e) { SEED = {}; }
// A build-time snapshot is only usable if the current code wrote it. The 29 December snapshot
// predates the candidate document, so serving it is exactly what made the first paint look thin:
// no career history, no written profile. Drop any snapshot that fails the shape test.
const seedUsable = (d) => !!d && Array.isArray(d.candidates) && d.candidates.length > 0 &&
  d.candidates.every((c) => c && c.cv && Array.isArray(c.experience));
Object.keys(SEED).forEach((k) => { if (!seedUsable(SEED[k])) delete SEED[k]; });

const STAGE_LABEL = { Identified: "Probe", MAPPED: "Grid", SWING: "Sweep", DEEP: "Deep", WAVE: "Wave", CLIENT: "Lens", HOLD: "On hold", REJECTED: "Rejected" };
const STAGE_RANK = { Identified: 0, MAPPED: 1, SWING: 2, DEEP: 3, WAVE: 4, CLIENT: 5 };
const STAGE_PCT = { Identified: 15, MAPPED: 28, SWING: 38, DEEP: 52, WAVE: 70, CLIENT: 86 };
const inList = (a) => "(" + a.map((x) => '"' + String(x).replace(/"/g, "") + '"').join(",") + ")";
const clean = (t) => String(t || "").replace(/^SWEEP:\s*/i, "").replace(/\s+—.*$/, "").trim();

const CACHE = new Map();
// Counting pipeline rows is a full table read per mandate. Keep the answer for ten minutes so a
// second page load does not pay for it again.
let COUNT_CACHE = { at: 0, map: new Map() };
const TTL = 30 * 60 * 1000;
const BOOT = {};

function bandKey(b, s) {
  const n = s == null || s === "" ? null : Number(s);
  if (n != null && !isNaN(n)) return n >= 75 ? "gold" : n >= 60 ? "silver" : "below";
  const k = String(b || "").toLowerCase();
  if (k === "green" || k === "good") return "gold";
  if (k === "blue" || k === "fair") return "silver";
  if (k) return "below";
  return "";
}

function recapOf(o) {
  const bits = [];
  if (o.headline) bits.push(o.headline);
  else if (o.company) bits.push(o.company);
  if (o.location) bits.push(o.location);
  if (o.years) bits.push(o.years + " yrs in market");
  if (o.company && o.headline && o.headline.indexOf(o.company) === -1) bits.push(o.company);
  return bits.join(" · ");
}

function yearOf(v) {
  const m = String(v == null ? "" : v).match(/(19|20)\d{2}/);
  return m ? Number(m[0]) : null;
}

function careerList(h) {
  if (!Array.isArray(h)) return [];
  const out = [];
  h.slice(0, 9).forEach((r) => {
    const role = r.title || r.role || "";
    const org = r.organization || r.company || "";
    if (!role && !org) return;
    const a = yearOf(r.start);
    const b = /^none$/i.test(String(r.end == null ? "" : r.end)) ? null : yearOf(r.end);
    out.push({ role: String(role), org: String(org), from: a, to: b, span: a || b ? String(a || "?") + "–" + (b || "now") : "" });
  });
  return out;
}

function careerText(h) {
  if (!h) return "";
  if (Array.isArray(h)) {
    return h.slice(0, 8).map((r) => {
      const t = r.title || r.role || "";
      const o = r.organization || r.company || "";
      const a0 = String(r.start || "").slice(0, 4), b0 = String(r.end || "").slice(0, 4);
      const a = /^none$/i.test(a0) ? "" : a0, b = /^none$/i.test(b0) ? "" : b0;
      const span = a || b ? " (" + (a || "?") + "–" + (b || "now") + ")" : "";
      return [t, o].filter(Boolean).join(" · ") + span;
    }).filter(Boolean).join("\n").slice(0, 900);
  }
  if (typeof h === "object") return "";
  return String(h).slice(0, 900);
}

// ── the CV ────────────────────────────────────────────────────────────────
// House convention (NEXUS CV Writer, Dec 2026): every role with dates and what it produced,
// then education, certifications, languages. Compensation and contact details never go on the
// CV sheet — they sit in the internal read instead.
const NOW_YEAR = (() => { const d = new Date(); return d.getFullYear() + (d.getMonth() + d.getDate() / 30) / 12; })();

function monthYear(v) {
  const t = String(v == null ? "" : v).trim();
  if (!t || /^none$/i.test(t)) return null;
  const m = t.match(/(19|20)\d{2}(?:[.\-/](\d{1,2}))?/);
  if (!m) return null;
  const y = Number(m[0].slice(0, 4));
  const mo = m[1] ? Math.min(12, Math.max(1, Number(m[1]))) : 1;
  return y + (mo - 1) / 12;
}

function expList(c) {
  const pick = (o, keys) => { for (const k of keys) if (o && o[k]) return String(o[k]); return ""; };
  const out = [];
  const src = Array.isArray(c.linkedin_experience) && c.linkedin_experience.length
    ? c.linkedin_experience
    : Array.isArray(c.career_history) ? c.career_history : [];

  src.forEach((r) => {
    if (!r || typeof r !== "object") return;
    const role = pick(r, ["title", "role", "position", "job_title"]);
    const org = pick(r, ["company", "organization", "employer", "org"]);
    if (!role && !org) return;
    const a = monthYear(pick(r, ["start", "from", "start_date"]));
    const endRaw = pick(r, ["end", "to", "end_date"]);
    const b = /^none$/i.test(endRaw) || /^present$/i.test(endRaw) ? null : monthYear(endRaw);
    const desc = pick(r, ["description", "summary", "details"]);
    out.push({
      role, org,
      from: a, to: b,
      span: (a ? String(Math.floor(a)) : "?") + " — " + (b ? String(Math.floor(b)) : "now"),
      years: a ? Math.round((Math.max(0, (b || NOW_YEAR) - a)) * 10) / 10 : null,
      now: !b,
      bullets: desc ? desc.split(/\n+|•|\u2022/).map((x) => x.trim()).filter((x) => x.length > 18).map((x) => (x.length > 260 ? x.slice(0, 257).replace(/\s+\S*$/, "") + "…" : x)).slice(0, 4) : []
    });
  });

  // some records keep the path as one text blob — "Role · Company (2019–2021)" per line
  if (!out.length && typeof c.career_history === "string" && c.career_history.trim()) {
    c.career_history.split(/\n+|;\s*/).forEach((line) => {
      const t = line.trim();
      if (t.length < 6) return;
      const years = t.match(/\((\d{4})\s*[–\-—]\s*(\d{4}|now|present)\)/i);
      const head = years ? t.slice(0, years.index).trim() : t;
      const bits = head.split(/\s+·\s+|\s+at\s+|\s+@\s+/);
      const role = (bits[0] || "").replace(/[,\s]+$/, "");
      const org = (bits[1] || "").replace(/[,\s]+$/, "");
      const a = years ? Number(years[1]) : null;
      const b = years && /^\d{4}$/.test(years[2]) ? Number(years[2]) : null;
      if (!role && !org) return;
      out.push({
        role, org, from: a, to: b,
        span: a ? a + " — " + (b ? b : "now") : "",
        years: a ? Math.round((Math.max(0, (b || NOW_YEAR) - a)) * 10) / 10 : null,
        now: a ? !b : false,
        bullets: []
      });
    });
  }

  return out
    .sort((x, y) => (y.from || 0) - (x.from || 0))
    .slice(0, 14);
}

function eduList(c) {
  const src = Array.isArray(c.linkedin_education) && c.linkedin_education.length
    ? c.linkedin_education
    : Array.isArray(c.education) ? c.education : [];
  return src.filter((e) => e && (e.school || e.degree)).slice(0, 4).map((e) => ({
    school: String(e.school || e.institution || ""),
    degree: [e.degree, e.field].filter(Boolean).join(", "),
    span: [String(e.start || "").slice(0, 4), String(e.end || "").slice(0, 4)].filter(Boolean).join("–")
  }));
}

function asList(v, cap) {
  if (Array.isArray(v)) return v.map((x) => String(typeof x === "object" && x ? (x.name || x.skill || "") : x)).filter(Boolean).slice(0, cap || 10);
  if (typeof v === "string" && v.trim()) return v.split(/[,;|]/).map((x) => x.trim()).filter(Boolean).slice(0, cap || 10);
  return [];
}

function compText(v) {
  if (v == null || v === "") return "";
  if (typeof v === "number") return String(v);
  const t = String(v).trim();
  return t.length > 40 ? t.slice(0, 40) : t;
}

async function withTimeout(p, ms, fallback) {
  let t;
  const guard = new Promise((res) => { t = setTimeout(() => res(fallback), ms); });
  try { return await Promise.race([p, guard]); } finally { clearTimeout(t); }
}

// The brief the search is running against. Everything a client is allowed to see: what the
// role is, what the must-haves are, and what would rule someone out. Never the fee, never
// the client's internal scoring.
// A profile line for the card: stop at a sentence, never mid-word.
function cleanSummary(t) {
  const x = String(t || "").replace(/\s+/g, " ").trim();
  if (!x) return "";
  if (x.length <= 210) return x;
  const head = x.slice(0, 210);
  const stop = Math.max(head.lastIndexOf(". "), head.lastIndexOf("; "), head.lastIndexOf(" — "));
  if (stop > 90) return head.slice(0, stop + 1);
  return head.replace(/[\s,;:]+\S*$/, "") + "…";
}

function briefOf(m) {
  const req = m.requirements && typeof m.requirements === "object" ? m.requirements : {};
  const ideal = m.ideal_profile && typeof m.ideal_profile === "object" ? m.ideal_profile : {};
  const list = (v) => (Array.isArray(v) ? v.map((x) => String(x).trim()).filter(Boolean) : (typeof v === "string" && v.trim() ? [v.trim()] : []));
  const jdRaw = String(m.jd_text || m.jd_description || "").replace(/\r/g, "").replace(/\n{3,}/g, "\n\n").trim();

  // The JD in the database is the internal working document: Markdown, staff annotations, a
  // superseded draft at the bottom. A client must never see any of that. Strip the Markdown,
  // keep only the sections a client may read, and drop the annotation lines by name.
  const stripMd = (t) => String(t || "").replace(/[*_`]/g, "").replace(/^#{1,6}\s*/, "").replace(/\s+/g, " ").trim();
  // A label pasted in front of a line ("Knowledge/Experience/Key Skills Minimum of 10 years…") is
  // a table header that survived the PDF, not part of the sentence. Drop it, and the stray ";".
  const tidy = (t) => stripMd(t)
    .replace(/^[A-Z][\w&\- ]{2,60}(\/[A-Z][\w&\- ]{2,40})+\s+(?=\S)/, "")
    .replace(/^(skills?|key skills|main duties|duties|responsibilities|requirements|qualifications|experience|knowledge|about the role|the role|benefits|package)\b[\s/:-]+(?=[A-Z0-9])/i, "")
    .replace(/[;；]\s*$/, "")
    .trim();
  const INTERNAL = /(candidate-facing|dex_role_content|must not be sent|do not send|not a figure the client has published|lyc.s recommendation|archived|jd gap|draft for|signature fields are blank|no standalone client jd|reconstructed from|not verbatim approved|internal only|\[confirm|^status\s*:|^band\s*:|^level\s*:|^client\s*:|^(base\s+)?location\s*:|^languages?\s*:|^company\s*:|^(reports? to|reporting to|line manager)\s*:|^title\s*:|^business unit\s*:|^position\s*:|^job\s*:|^grade\s*:|^start date\s*:|^dotted line\s*:|^delegates\s*:|^industry\s*:|^department\s*:|^fee\s*:)/i;
  const KEEP = /(why this seat exists|opening line|the job|what they need|requirements|must have|what good looks like|responsibilities|about the role|the brief)/i;
  const sections = [];
  let cur = null;
  jdRaw.split("\n").forEach((raw) => {
    const line = raw.trim();
    if (!line) return;
    const head = line.match(/^#{1,6}\s+(.*)$/);
    if (head) {
      const title = stripMd(head[1]);
      cur = KEEP.test(title) ? { title, items: [] } : null;
      if (cur) sections.push(cur);
      return;
    }
    if (!cur) return;
    const bullet = /^([-\u2022*\u00b7]|\d{1,2}[.)])\s+/.test(line);
    const num = (line.match(/^(\d{1,2})[.)]\s+/) || [])[1] || "";
    const text = tidy(line.replace(/^([-\u2022*\u00b7]|\d{1,2}[.)])\s+/, ""));
    if (!text || INTERNAL.test(text)) return;
    cur.items.push({ bullet, num, text });
  });

  // A PDF turned into text has no headings at all. Then the whole document is the brief, and the
  // same line-level filter still keeps the staff notes out.
  if (!sections.length) {
    const one = { title: "Responsibilities", items: [] };
    let buf = "";
    const flush = () => { const t = tidy(buf); if (t) one.items.push({ bullet: false, num: "", text: t }); buf = ""; };
    jdRaw.split("\n").forEach((raw) => {
      const line = raw.trim();
      if (!line || /^#{1,6}\s/.test(line)) { flush(); return; }
      const bullet = /^([-\u2022*\u00b7]|\d{1,2}[.)])\s+/.test(line);
      const text = tidy(line.replace(/^([-\u2022*\u00b7]|\d{1,2}[.)])\s+/, ""));
      if (!text || INTERNAL.test(text)) return;
      if (bullet) { flush(); one.items.push({ bullet: true, num: "", text }); return; }
      // A PDF breaks a sentence across lines. Glue them back until it closes — judged on the
      // line as it arrived, before the stray ";" is tidied away.
      const closes = /[.:;!?\u3002\uff1a\uff1b\uff01\uff1f]$/.test(line);
      buf = buf ? buf + (/-\u2013$/.test(buf) ? "" : " ") + text : text;
      if (closes || buf.length > 700) flush();
    });
    flush();
    if (one.items.length) sections.push(one);
  }

  const jd = sections
    .map((sec) => (sec.title ? sec.title + "\n" : "") + sec.items.map((it) => (it.num ? it.num + ". " : it.bullet ? "- " : "") + it.text).join("\n"))
    .join("\n\n")
    .slice(0, 9000);

  const lines = sections.flatMap((sec) => sec.items.map((it) => it.text));
  const pick = (re) => sections.filter((sec) => re.test(sec.title)).flatMap((sec) => sec.items.map((it) => it.text));
  // "What they need" is the must-have list. "The job" describes the seat and belongs in the body,
  // not in the checklist — only fall back to it when there is no requirements section at all.
  const flagged = (re) => sections.filter((sec) => re.test(sec.title)).flatMap((sec) => sec.items.filter((it) => it.bullet).map((it) => it.text));
  const bullets = (flagged(/what they need|requirements|must have/i).length
    ? flagged(/what they need|requirements|must have/i)
    : flagged(/the job|responsibilities/i))
    .filter((x) => x.length >= 24 && x.length <= 320);
  // Some briefs list skills as plain lines, one per line, with no bullet character. Then a short
  // line is a requirement too — otherwise the card would show no "Must have" at all.
  const NEED = /(\d+\s*(\+)?\s*years|minimum of|experience|skills|knowledge|proven|ability to|track record|degree|fluent|bilingual|familiar with)/i;
  const loose = !bullets.length
    ? sections.flatMap((sec) => sec.items.filter((it) => !it.bullet).map((it) => it.text))
      .filter((x) => x.length >= 24 && x.length <= 200)
      .sort((a, b2) => (NEED.test(b2) ? 1 : 0) - (NEED.test(a) ? 1 : 0)).slice(0, 6)
    : [];
  const where = String(req.location || m.location || "").slice(0, 200);
  let must = list(req.must_have || req.must_haves || req.requirements).map(stripMd).filter((x) => x && !INTERNAL.test(x)).slice(0, 10);
  if (!must.length) must = (bullets.length ? bullets : loose).slice(0, 6);
  const cut = (t, n) => {
    const x = String(t || "").replace(/\s+/g, " ").trim();
    if (x.length <= n) return x;
    const piece = x.slice(0, n);
    const stop = Math.max(piece.lastIndexOf(". "), piece.lastIndexOf("; "));
    return stop > 60 ? piece.slice(0, stop + 1) : piece.replace(/\s+\S*$/, "") + "…";
  };
  const note = cut(stripMd(m.client_summary), 300)
    || cut(sections.filter((sec) => /why this seat exists|about the role|the brief/i.test(sec.title))
      .flatMap((sec) => sec.items.filter((it) => !it.bullet).map((it) => it.text))
      .sort((a, b2) => b2.length - a.length)[0], 360)
    || cut(lines.find((x) => x.length > 90 && !/page \d/i.test(x)), 220);
  const idealText = stripMd(String(ideal.ideal || ideal.summary || ideal.profile || "")).slice(0, 700);

  // The words this search is actually about. Used to explain why a profile is on the list.
  const stop = {
    about: 1, which: 1, their: 1, there: 1, would: 1, these: 1, those: 1, other: 1, under: 1, while: 1,
    should: 1, within: 1, could: 1, years: 1, year: 1, team: 1, teams: 1, working: 1, work: 1, role: 1,
    roles: 1, strong: 1, ability: 1, experience: 1, experienced: 1, knowledge: 1, business: 0, company: 1,
    companies: 1, candidate: 1, successful: 1, requirements: 1, responsibilities: 1, position: 1, please: 1,
    apply: 1, email: 1, need: 1, must: 1, have: 1, will: 1, with: 1, from: 1, this: 1, that: 1, your: 1,
    asia: 1, china: 1, market: 1, markets: 1, development: 1, management: 1, manager: 1, director: 1
  };
  const freq = new Map();
  const count = (text, weight) => {
    String(text || "").toLowerCase().split(/[^a-z&+]{1,}/).forEach((w) => {
      if (w.length < 5 || stop[w]) return;
      if (Object.prototype.hasOwnProperty.call(stop, w)) return;
      freq.set(w, (freq.get(w) || 0) + weight);
    });
  };
  count((must || []).join(" "), 3);
  count(idealText, 2);
  count(jd.slice(0, 12000), 1);
  const kw = Array.from(freq.entries()).filter(([, n]) => n >= 3).sort((a, b) => b[1] - a[1]).map(([w]) => w).slice(0, 16);

  return {
    jd: jd.slice(0, 9000),
    must: must.slice(0, 10),
    nice: list(req.nice_to_have || req.nice).map(stripMd).filter((x) => x && !INTERNAL.test(x)).slice(0, 6),
    reject: (typeof ideal.reject === "string" ? stripMd(ideal.reject) : list(ideal.reject).map(stripMd).join("; ")).slice(0, 600),
    ideal: idealText,
    where,
    when: String(req.timeline || "").slice(0, 200),
    comp: String(m.compensation_range || "").slice(0, 200),
    targets: list(m.target_companies).map(stripMd).slice(0, 10),
    note,
    mustText: must.join(" "),
    kw
  };
}

// Why this person is on the list — written from the record we hold, in plain words, so a client
// can read the reasoning instead of a number. Two kinds: a reason to look closer, and a flag.
function fitFor(c, b) {
  const out = [];
  if (!b) return out;
  const roles = (c.roles || []).map((r) => (r.title || "") + " " + (r.company || "") + " " + (r.description || "")).join(" ");
  const hay = ((c.headline || "") + " " + (c.company || "") + " " + (c.summary || "") + " " + roles + " " + (c.education || [])).toLowerCase();

  const targets = (b.targets || []).filter(Boolean);
  const hit = targets.find((t) => hay.indexOf(String(t).toLowerCase().split(/[,(]/)[0].trim()) > -1);
  if (hit) out.push({ k: "plus", t: "Has already worked inside a named target — " + hit });

  // Domain match: which of the words the brief keeps repeating show up in their history.
  // Words that name a place or an org shape, not a capability: they must never be offered to a
  // client as "the trade this career reads in".
  const flat = { group: 1, southeast: 1, south: 1, east: 1, west: 1, north: 1, asia: 1, asian: 1, international: 1, global: 1, regional: 1, senior: 1, level: 1, based: 1, large: 1, small: 1, holding: 1, technologies: 1, solutions: 1, services: 1, industries: 1 };
  const matched = (b.kw || []).filter((w) => !flat[w] && hay.indexOf(w) > -1).slice(0, 3);
  if (matched.length >= 2) out.push({ k: "plus", t: "Career reads in the same trade as the brief — " + matched.join(", ") });
  else if (matched.length === 1) out.push({ k: "plus", t: "One clear thread with the brief — " + matched[0] });

  if (c.tenure && c.tenure.avg) {
    if (c.tenure.avg >= 3) out.push({ k: "plus", t: "Stays put — " + c.tenure.avg + " yrs average across " + c.tenure.roles + " roles" });
    else if (c.tenure.avg < 1.8) out.push({ k: "watch", t: "Moves often — " + c.tenure.avg + " yrs average across " + c.tenure.roles + " roles. Worth asking why before an interview" });
  }
  if (c.years && c.years >= 12) out.push({ k: "plus", t: c.years + " years in the market" });

  const place = String(c.location || "").toLowerCase();
  const geo = ["malaysia", "singapore", "indonesia", "vietnam", "thailand", "india", "china", "hong kong", "taiwan", "japan", "korea", "philippines"].find((g) => place.indexOf(g) > -1 && String(b.where || "").toLowerCase().indexOf(g) > -1);
  if (geo) out.push({ k: "plus", t: "Based in " + c.location + " — already inside the patch" });
  if (c.comp_note) out.push({ k: "plus", t: c.comp_note });

  if (c.confirmed === false) out.push({ k: "watch", t: "Record is still thin — history to be completed and confirmed before an interview" });
  return out.slice(0, 6);
}

// One sentence a client can read before the bullets: who this is and what the record says.
function fitIntro(c, b) {
  if (!c || c.thin) return "";
  const bits = [];
  const head = String(c.headline || "");
  const comp = String(c.company || "");
  const now = comp && head.toLowerCase().replace(/[^a-z]/g, "").indexOf(comp.toLowerCase().replace(/[^a-z]/g, "").slice(0, 6)) > -1
    ? head
    : [head, comp].filter(Boolean).join(" at ");
  if (now) bits.push("Currently " + now + ".");
  const ten = c.tenure || {};
  if (ten.roles && ten.avg && Number(ten.avg) >= 3) bits.push("Held " + ten.roles + " roles at " + ten.avg + " years each — a builder, not a mover.");
  const matched = (b && b.kw ? b.kw : []).filter((w) => ((c.headline || "") + " " + (c.company || "") + " " + (c.summary || "")).toLowerCase().indexOf(w) > -1).slice(0, 2);
  if (matched.length) bits.push("The thread with this brief is " + matched.join(" and ") + ".");
  if (c.confirmed === false) bits.push("The career history is still being confirmed.");
  return bits.join(" ").slice(0, 320);
}

async function build(scope, detailed, staff) {
  const owner = new Map();
  const ids = [];
  scope.forEach((c) => (c.mandates || []).forEach((m) => { if (!owner.has(m)) { owner.set(m, c.id); ids.push(m); } }));
  if (!ids.length) return { mandates: [], candidates: [], timing: {} };
  const T0 = Date.now();

  // Stage 1: mandates + every profile already released to the client (stage CLIENT).
  // One parallel round trip for everything stage 1 needs. The pipeline count used to run after
  // this block, which added a full Supabase hop to every page load.
  const countFresh = COUNT_CACHE.at && Date.now() - COUNT_CACHE.at < 10 * 60 * 1000 && ids.every((id) => COUNT_CACHE.map.has(id));
  const [mrows, clientRows, pcRows] = await Promise.all([
    sb(`mandates?select=id,title,location,status,total_candidates,shortlisted_count,jd_text,jd_description,requirements,ideal_profile,compensation_range,target_companies,client_summary&id=in.${inList(ids)}`),
    detailed
      ? sb(`candidate_pipeline?select=id,mandate_id,contact_id,stage,score,score_band,updated_at&mandate_id=in.${inList(ids)}&stage=eq.CLIENT&limit=400`).catch(() => [])
      : Promise.resolve([]),
    countFresh ? Promise.resolve(null) : sbAll(`candidate_pipeline?select=mandate_id&mandate_id=in.${inList(ids)}&order=id`, 8).catch(() => null)
  ]);
  // The mandates.total_candidates column is stale for some searches (Pandrol Sales Director reads 0
  // against 379 real pipeline rows). Count the rows we actually hold instead.
  let pipeCount = null;
  if (Array.isArray(pcRows)) {
    pipeCount = new Map();
    pcRows.forEach((r) => pipeCount.set(r.mandate_id, (pipeCount.get(r.mandate_id) || 0) + 1));
    COUNT_CACHE = { at: Date.now(), map: pipeCount };
  } else if (countFresh) {
    pipeCount = COUNT_CACHE.map;
  }
  const t1 = Date.now() - T0;

  const rows = Array.isArray(clientRows) ? clientRows : [];
  const byMandate = new Map();
  rows.forEach((r) => {
    const arr = byMandate.get(r.mandate_id) || [];
    arr.push(r);
    byMandate.set(r.mandate_id, arr);
  });

  // No shortlist released yet: fall back to the strongest wave profiles so the page is never blank.
  const bare = ids.filter((id) => !(byMandate.get(id) || []).length);
  // The wave fallback exists so staff are never looking at a blank page. A client only ever sees
  // profiles we have actually released, so it stays off for client sessions.
  if (detailed && staff && bare.length) {
    const w = await sb(`candidate_pipeline?select=id,mandate_id,contact_id,stage,score,score_band,updated_at&mandate_id=in.${inList(bare)}&stage=eq.WAVE&score=not.is.null&order=score.desc&limit=${Math.min(120, bare.length * 8)}`).catch(() => []);
    (Array.isArray(w) ? w : []).forEach((r) => {
      const arr = byMandate.get(r.mandate_id) || [];
      if (arr.length < 8) arr.push(r);
      byMandate.set(r.mandate_id, arr);
    });
  }

  const picks = [];
  ids.forEach((id) => { for (const r of byMandate.get(id) || []) picks.push(r); });
  const topPicks = picks.slice(0, 400);
  const contactIds = [...new Set(topPicks.map((p) => p.contact_id).filter(Boolean))];

  // Stage 2: contacts for the released profiles (one read). NEXUS dims are optional.
  let contacts = [], assess = [];
  const T2 = Date.now();
  if (contactIds.length) {
    const out = await Promise.all([
      sb(`contacts?select=id,name,headline,current_title,location,city,country,years_of_experience,avatar_url,linkedin_url,current_company,company_name,summary,career_history,canvas_pdf_url,linkedin_experience,linkedin_education,education,linkedin_languages,languages,linkedin_certifications,skills,comp_current,comp_expected,career_tier,data_confidence,proximity&id=in.${inList(contactIds)}`),
      withTimeout(
        sb(`candidate_assessments?select=contact_id,score,results&contact_id=in.${inList(contactIds)}&assessment_type=eq.nexus&limit=200`).catch(() => []),
        2500, []
      )
    ]);
    contacts = out[0] || []; assess = Array.isArray(out[1]) ? out[1] : [];
  }
  const t2 = Date.now() - T2;

  const cMap = new Map(contacts.map((c) => [c.id, c]));
  const aMap = new Map();
  assess.forEach((a) => { if (!aMap.has(a.contact_id)) aMap.set(a.contact_id, a); });

  const candidates = [];
  const seen = new Set();
  topPicks.forEach((p) => {
    if (seen.has(p.id)) return;
    seen.add(p.id);
    const c = cMap.get(p.contact_id) || {};
    // A profile only reaches the client if it carries something to read or a score.
    const thin = p.score == null && !c.headline && !c.current_title && !c.summary;
    const a = aMap.get(p.contact_id);
    let dims = null;
    const raw = a && a.results && a.results.dims;
    if (Array.isArray(raw) && raw.length) {
      const o = {};
      raw.slice(0, 5).forEach((d) => {
        const max = Number(d.max) || 100;
        o[String(d.k || "").slice(0, 14)] = Math.round((Number(d.v) || 0) / max * 100);
      });
      dims = o;
    }
    const company = c.current_company || c.company_name || (String(c.headline || "").split(/\s+at\s+/i)[1] || "");
    const career_list = careerList(c.career_history);
    const firstYear = career_list.reduce((m, r) => (r.from && (!m || r.from < m) ? r.from : m), null);
    const yrs = c.years_of_experience || (firstYear ? Math.max(1, new Date().getFullYear() - firstYear) : null);
    const strengths = dims ? Object.entries(dims).sort((x, y) => y[1] - x[1]).slice(0, 2).map(([k]) => k) : [];
    candidates.push({
      id: p.id,
      contact_id: p.contact_id || null,
      mandate_id: p.mandate_id,
      name: c.name || "Profile",
      headline: String(c.headline || c.current_title || "").split(/\s*[|·•]\s*/)[0].trim(),
      company,
      location: [c.city, c.country].filter(Boolean).join(", ") || c.location || "",
      years: yrs,
      score: p.score == null ? (a ? a.score : null) : Math.round(p.score),
      band: bandKey(p.score_band, p.score == null ? (a ? a.score : null) : p.score),
      stage: STAGE_LABEL[p.stage] || p.stage || "",
      thin: !!thin,
      summary_auto: !(c.summary && String(c.summary).trim()),
      // The client never reads the candidate's own profile text. The introduction is written
      // below, from the record, once the career and tenure are known.
      summary: "",
      raw_summary: cleanSummary(c.summary) || "", 
      dims,
      strengths,
      career_list,
      cv_url: c.canvas_pdf_url || "",
      linkedin_url: c.linkedin_url && c.linkedin_url.indexOf("linkedin.com/in") > -1 ? c.linkedin_url.split(",")[0] : "",
      photo_url: c.avatar_url || "",
      career: careerText(c.career_history),
      experience: expList(c),
      education: eduList(c),
      certs: asList(c.linkedin_certifications, 6),
      languages: asList(c.linkedin_languages || c.languages, 6),
      skills: asList(c.skills, 10),
      comp: { current: compText(c.comp_current), expected: compText(c.comp_expected) },
      confidence: c.data_confidence == null ? null : Number(c.data_confidence),
      updated: p.updated_at
    });
  });

  const mandates = (mrows || []).map((m) => {
    const rows2 = byMandate.get(m.id) || [];
    const own = candidates.filter((c) => c.mandate_id === m.id);
    const rel = rows2.filter((r) => r.stage === "CLIENT").length;
    // "Presented" is what we have actually released, never the staff fallback.
    const pres = rel;
    const best = rows2.length ? Math.max.apply(null, rows2.map((r) => STAGE_RANK[r.stage] == null ? -1 : STAGE_RANK[r.stage])) : 2;
    let stageKey = Object.keys(STAGE_RANK).find((k) => STAGE_RANK[k] === Math.max(best, 2)) || "SWING";
    if (pres > 0) stageKey = "CLIENT";
    const topScore = own.length ? Math.max.apply(null, own.map((c) => c.score || 0)) : null;
    const done = /complete|closed|placed/i.test(String(m.status || ""));
    return {
      id: m.id,
      client_id: owner.get(m.id),
      title: clean(m.title),
      role: "Executive search",
      location: m.location || "",
      stage: STAGE_LABEL[stageKey],
      progress: done ? 100 : Math.min(88, STAGE_PCT[stageKey] + Math.min(5, own.length)),
      counts: {
        screened: pipeCount ? (pipeCount.get(m.id) || 0) : (Number(m.total_candidates) || 0),
        presented: pres,
        shortlist: own.length,
        released: rel,
        top_score: topScore
      },
      summary: "",
      target_close: null,
      brief: briefOf(m)
    };
  }).sort((a, b) => b.progress - a.progress);

  const nonEmpty = mandates.filter((m) => m.counts.shortlist > 0 || (m.counts.presented || 0) > 0);
  if (nonEmpty.length) {
    const keep = new Set(nonEmpty.map((m) => m.id));
    for (let i = mandates.length - 1; i >= 0; i--) if (!keep.has(mandates[i].id)) mandates.splice(i, 1);
  }

  candidates.forEach((c) => {
    const ys = (c.experience || []).map((r) => r.years).filter((y) => y && y > 0.4);
    const avg = ys.length ? Math.round((ys.reduce((x, y) => x + y, 0) / ys.length) * 10) / 10 : null;
    c.tenure = {
      roles: (c.experience || []).length,
      avg: avg,
      read: avg == null ? "" : avg < 1.8 ? "Fast mover" : avg < 3 ? "Steps every ~2 years" : "Long tenure"
    };
    const nRoles = (c.experience || []).length;
    const nEdu = (c.education || []).length;
    c.confirmed = !!(nRoles >= 2 || (nRoles >= 1 && nEdu >= 1));
    c.missing = [
      nRoles ? null : "career history",
      nEdu ? null : "education",
      (c.raw_summary || c.summary) ? null : "profile note"
    ].filter(Boolean);
    if (!staff) c.comp = null;
  });

  const briefBy = new Map(mandates.map((m) => [m.id, m.brief]));
  const titleBy = new Map(mandates.map((m) => [m.id, m.title]));
  candidates.forEach((c) => {
    const b = briefBy.get(c.mandate_id);
    c.fit = fitFor(c, b);
    // One introduction per person per search: the record supplies the facts, the brief supplies
    // the angle, lib/copy.js supplies the voice.
    c.intro = writeIntro(c, b, { mandate: titleBy.get(c.mandate_id) || "this search" });
    // The profile the client opens is a document in the house CV shape: two paragraphs of
    // profile, then experience, education, languages and systems, then the source note.
    c.cv = writeProfile(c, b, { mandate: titleBy.get(c.mandate_id) || "this search" });
    c.fit_intro = "";
    if (!staff) delete c.raw_summary;
  });

  candidates.sort((a, b) => (b.score || 0) - (a.score || 0));

  // A client never receives a number or a band value — only what is written and the strength
  // shapes. (Band words like Gold/Silver read as a grade, so they stay internal.)
  if (!staff) {
    candidates.forEach((c) => { delete c.score; delete c.band; });
    mandates.forEach((m) => { m.counts.top_score = null; });
  }

  return { mandates, candidates, timing: { mandates_ms: t1, profiles_ms: t2, total_ms: Date.now() - T0 } };
}

// Snapshot payloads were baked from staff views, so they still carry scores and band words.
// Any payload going to a non-staff session is scrubbed again on the way out.
function scrub(d) {
  return Object.assign({}, d, {
    candidates: (d.candidates || []).map((c) => { const x = Object.assign({}, c); delete x.score; delete x.band; x.comp = null; return x; }),
    mandates: (d.mandates || []).map((m) => Object.assign({}, m, { counts: Object.assign({}, m.counts || {}, { top_score: null }) }))
  });
}

module.exports = async (req, res) => {
  const s = readSession(req);
  if (!s) return json(res, 401, { error: "not signed in" });

  const all = clients();
  const q = (req.url || "").split("?")[1] || "";
  const params = new URLSearchParams(q);
  const want = params.get("client");
  const force = params.get("refresh") === "1";
  const staff = s.role === "admin" || s.role === "partner";
  const throughClientEyes = !!(staff && want && params.get("as") === "1");
  const scope = staff ? (want ? all.filter((c) => c.id === want) : all) : all.filter((c) => c.id === s.client);
  const clientList = scope.map((c) => ({ id: c.id, name: c.name }));
  const key = scope.map((c) => c.id).join("|") + (throughClientEyes ? ":as" : want || s.role !== "admin" ? ":full" : ":lens");

  const out = (d) => (staff && !throughClientEyes ? d : scrub(d));
  const hit = CACHE.get(key);
  const fresh = hit && Date.now() - hit.at < TTL;

  // Serve stale immediately and refresh in the background: no one waits twice.
  if (hit && fresh && !force) {
    return json(res, 200, Object.assign({ clients: clientList, updated_at: new Date(hit.at).toISOString(), cached: true }, out(hit.data)));
  }
  // Cold start: answer from the build-time snapshot instantly, refresh in the background.
  if (!hit && SEED[key] && !force) {
    const d = SEED[key];
    if (!BOOT[key] || Date.now() - BOOT[key] > 60000) {
      BOOT[key] = Date.now();
      build(scope, key.endsWith(":full") || isStaff(s.role), isStaff(s.role) && !throughClientEyes).then((fresh) => CACHE.set(key, { at: Date.now(), data: fresh })).catch(() => { BOOT[key] = false; });
    }
    return json(res, 200, Object.assign({ clients: clientList, updated_at: new Date().toISOString(), cached: true, stale: true, seed: true }, out(d)));
  }
  if (hit && !force) {
    if (!hit.refreshing) {
      hit.refreshing = true;
      build(scope, key.endsWith(":full") || isStaff(s.role), isStaff(s.role) && !throughClientEyes).then((d) => CACHE.set(key, { at: Date.now(), data: d })).catch(() => {});
    }
    return json(res, 200, Object.assign({ clients: clientList, updated_at: new Date(hit.at).toISOString(), cached: true, stale: true }, out(hit.data)));
  }

  try {
    // A refresh must never outlive the page: if the database is stalled, give the caller what we
    // already hold (cache or build-time snapshot) rather than a request that sits open for a minute.
    const data = await withTimeout(build(scope, key.endsWith(":full") || isStaff(s.role), isStaff(s.role) && !throughClientEyes), 20000, null);
    if (!data) throw new Error("database not responding");
    CACHE.set(key, { at: Date.now(), data });
    return json(res, 200, Object.assign({ clients: clientList, updated_at: new Date().toISOString(), timing: data.timing }, out(data)));
  } catch (e) {
    if (process.env.PORTAL_DEBUG) console.error("[data] " + String((e && e.stack) || e).slice(0, 600));
    if (hit) return json(res, 200, Object.assign({ clients: clientList, updated_at: new Date(hit.at).toISOString(), cached: true, stale: true }, out(hit.data)));
    if (SEED[key]) return json(res, 200, Object.assign({ clients: clientList, updated_at: new Date().toISOString(), cached: true, stale: true, seed: true }, out(SEED[key])));
    return json(res, 200, { clients: clientList, mandates: [], candidates: [], warmed: false, degraded: String(e.message || e) });
  }
};

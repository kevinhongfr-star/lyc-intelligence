const { clients, isStaff, sb, readSession, json } = require("../lib/portal");

// What the client thinks of a profile: score, verdict, interview times.
// It is a signal. It never moves a candidate's stage. LYC reads it and decides.

const ACTIONS = ["advance", "hold", "pass", "interview"];
const SB_URL = process.env.SUPABASE_URL || "https://rnnlteyqmtxkzllbohuu.supabase.co";
const SB_KEY = process.env.SUPABASE_SERVICE_KEY || "";

async function writeRows(path, body) {
  const r = await fetch(SB_URL + "/rest/v1/" + path, {
    method: "POST",
    headers: {
      apikey: SB_KEY,
      Authorization: "Bearer " + SB_KEY,
      "Content-Type": "application/json",
      Prefer: "return=representation"
    },
    body: JSON.stringify(body)
  });
  const text = await r.text();
  if (!r.ok) throw new Error("store " + r.status + " " + text.slice(0, 180));
  try { return JSON.parse(text); } catch (e) { return []; }
}

async function bodyOf(req) {
  if (req.body && typeof req.body === "object") return req.body;
  let raw = "";
  try { for await (const chunk of req) raw += chunk; } catch (e) {}
  let out = {};
  try { out = JSON.parse(raw || "{}"); } catch (e) { out = {}; }
  req.body = out;
  return out;
}

function withTimeout(promise, ms, fallback) {
  return Promise.race([
    promise,
    new Promise((res) => setTimeout(() => res(fallback), ms))
  ]);
}

function mandateSet(scope) {
  const m = new Set();
  scope.forEach((c) => (c.mandates || []).forEach((id) => m.add(id)));
  return m;
}

module.exports = async (req, res) => {
  const s = readSession(req);
  if (!s) return json(res, 401, { error: "not signed in" });

  const all = clients();
  // Staff can act as a client: body.as / ?as=<clientId> narrows both the permission and the signature.
  const asQ = new URLSearchParams((req.url || "").split("?")[1] || "").get("as");
  let actingAs = "";
  if (isStaff(s.role) && req.method === "POST") {
    const b0 = await bodyOf(req);
    const bodyAs = String(b0.as || "");
    const candidate = bodyAs || asQ || "";
    if (candidate && all.some((c) => c.id === candidate)) actingAs = candidate;
  }
  const scope = isStaff(s.role) ? (actingAs ? all.filter((c) => c.id === actingAs) : all) : all.filter((c) => c.id === s.client);
  const allowed = mandateSet(scope);
  if (!allowed.size) return json(res, 403, { error: "no searches in your view" });
  const inList = "(" + [...allowed].map((x) => '"' + x + '"').join(",") + ")";

  if (req.method === "GET") {
    // Fast path: one profile we are looking at. The whole-mandate list is only for staff dashboards.
    const q = new URLSearchParams((req.url || "").split("?")[1] || "");
    const one = String(q.get("contact") || "");
    try {
      const filter = /^[0-9a-f-]{36}$/i.test(one) ? `&source_id=eq.${one}` : "";
      const rows = await withTimeout(sb(
        `feedback_records?select=source_id,mandate_id,rating,summary,detailed_feedback,received_at` +
        `&mandate_id=in.${inList}&source_type=eq.client${filter}&order=received_at.desc&limit=${one ? 3 : 120}`
      ), 6000, []);
      const list = Array.isArray(rows) ? rows : [];
      const view = {};
      list.forEach((r) => { if (r.source_id && !view[r.source_id]) view[r.source_id] = r; });
      return json(res, 200, { feedback: Object.values(view), interviews: [] });
    } catch (e) {
      return json(res, 200, { feedback: [], interviews: [], error: "unavailable" });
    }
  }

  if (req.method !== "POST") return json(res, 405, { error: "use GET or POST" });

  let body = req.body;
  if (!body || typeof body !== "object") {
    try {
      let raw = "";
      for await (const chunk of req) raw += chunk;
      body = JSON.parse(raw || "{}");
    } catch (e) { body = {}; }
  }

  const mandate = String(body.mandate_id || "");
  const contact = String(body.contact_id || "");
  const action = String(body.action || "");
  const note = String(body.note || "").slice(0, 1200);
  const scores = body.scores && typeof body.scores === "object" ? body.scores : {};
  const slots = Array.isArray(body.slots) ? body.slots.slice(0, 3) : [];

  if (!mandate || !allowed.has(mandate)) return json(res, 403, { error: "that search is not yours" });
  if (!/^[0-9a-f-]{36}$/i.test(contact)) return json(res, 400, { error: "which profile?" });
  if (ACTIONS.indexOf(action) < 0) return json(res, 400, { error: "action must be advance, hold, pass or interview" });

  const clean = {};
  Object.keys(scores).slice(0, 6).forEach((k) => {
    const v = Number(scores[k]);
    if (v >= 1 && v <= 5) clean[String(k).slice(0, 24)] = Math.round(v);
  });
  const vals = Object.values(clean);
  const overall = vals.length ? Math.round((vals.reduce((a, b) => a + b, 0) / vals.length) * 10) / 10 : null;

  // the store only knows scheduled / completed / cancelled
  const wanted = [];
  if (action === "interview") {
    for (const slot of slots) {
      const d = new Date(String(slot && slot.when ? slot.when : ""));
      if (isNaN(d.getTime())) continue;
      const fmt = String((slot && slot.format) || "video");
      const known = fmt === "video" || fmt === "phone" ? fmt : null;
      const mins = Number(slot && slot.minutes) > 0 ? Math.round(Number(slot.minutes)) : 60;
      wanted.push({
        mandate_id: mandate,
        contact_id: contact,
        round: 1,
        interview_date: d.toISOString(),
        duration_minutes: mins,
        format: known,
        status: "scheduled",
        notes: "PROPOSED BY CLIENT" + (known ? "" : " (" + fmt + ")") + (note ? " — " + note : "")
      });
    }
    if (!wanted.length) return json(res, 400, { error: "pick a date and a time first" });
  }

  try {
    const saved = await writeRows("feedback_records", {
      source_type: "client",
      source_id: contact,
      mandate_id: mandate,
      contact_id: contact,
      rating: overall == null ? null : Math.round(overall),
      summary: action.toUpperCase(),
      detailed_feedback: JSON.stringify({
        action,
        scores: clean,
        overall,
        note: note || null,
        client: actingAs || s.client || "staff",
        actor_role: actingAs ? "client" : s.role,
        actor_name: s.name || null,
        via: "dex-ai-corporate"
      }),
      recorded_by: "client:" + (actingAs || s.client || "staff")
    });

    let talks = [];
    if (wanted.length) talks = await writeRows("interviews", wanted);

    return json(res, 200, {
      ok: true,
      verdict: action,
      overall,
      record: (saved && saved[0] && saved[0].id) || null,
      interviews: wanted.map((w) => w.interview_date)
    });
  } catch (e) {
    return json(res, 502, { error: "could not save that just now" });
  }
};

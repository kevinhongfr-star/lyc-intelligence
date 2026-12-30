const { isStaff, sb, readSession, json } = require("../lib/portal");

// Staff decisions. The client side (api/feedback.js) only records what the client thinks —
// it never moves a candidate. This endpoint is the one that actually changes the pipeline,
// because that is LYC's call to make.

const SB_URL = process.env.SUPABASE_URL || "https://rnnlteyqmtxkzllbohuu.supabase.co";
const SB_KEY = process.env.SUPABASE_SERVICE_KEY || "";
const STAGE_FOR = { present: "CLIENT", hold: "CLIENT", interview: "CLIENT", reject: "REJECTED" };

async function bodyOf(req) {
  if (req.body && typeof req.body === "object") return req.body;
  let raw = "";
  try { for await (const chunk of req) raw += chunk; } catch (e) {}
  let out = {};
  try { out = JSON.parse(raw || "{}"); } catch (e) { out = {}; }
  req.body = out;
  return out;
}

async function send(path, method, body, prefer) {
  const r = await fetch(SB_URL + "/rest/v1/" + path, {
    method,
    headers: {
      apikey: SB_KEY,
      Authorization: "Bearer " + SB_KEY,
      "Content-Type": "application/json",
      Accept: "application/json",
      Prefer: prefer || "return=representation"
    },
    body: body ? JSON.stringify(body) : undefined
  });
  const text = await r.text();
  if (!r.ok) throw new Error("store " + r.status + " " + text.slice(0, 180));
  try { return JSON.parse(text); } catch (e) { return []; }
}

module.exports = async (req, res) => {
  const s = readSession(req);
  if (!s) return json(res, 401, { error: "not signed in" });
  if (!isStaff(s.role)) return json(res, 403, { error: "only LYC can move a candidate" });
  if (req.method !== "POST") return json(res, 405, { error: "POST only" });

  const body = await bodyOf(req);
  const mandate = String(body.mandate_id || "");
  const contact = String(body.contact_id || "");
  const action = String(body.action || "").toLowerCase();
  const note = String(body.note || "").slice(0, 600);
  const slot = body.slot && typeof body.slot === "object" ? body.slot : null;

  if (!/^[0-9a-f-]{36}$/i.test(mandate) || !/^[0-9a-f-]{36}$/i.test(contact)) {
    return json(res, 400, { error: "which profile, on which search?" });
  }
  const stage = STAGE_FOR[action];
  if (!stage) return json(res, 400, { error: "action must be present, hold, reject or interview" });

  try {
    // 1. the pipeline itself
    const rows = await send(
      `candidate_pipeline?mandate_id=eq.${mandate}&contact_id=eq.${contact}`,
      "PATCH",
      { stage, updated_at: new Date().toISOString() }
    );

    // 2. an interview slot, when one was given
    let talked = null;
    if (action === "interview") {
      const when = new Date(String((slot && slot.when) || ""));
      if (isNaN(when.getTime())) return json(res, 400, { error: "pick a date and time" });
      const fmt = ["video", "phone"].indexOf(String(slot.format || "video")) > -1 ? String(slot.format || "video") : "video";
      const mins = Number(slot.minutes) > 0 ? Math.round(Number(slot.minutes)) : 60;
      const saved = await send("interviews", "POST", [{
        mandate_id: mandate,
        contact_id: contact,
        round: Number(slot.round) > 0 ? Math.round(Number(slot.round)) : 1,
        interview_date: when.toISOString(),
        duration_minutes: mins,
        format: fmt,
        status: "scheduled",
        notes: "SET BY LYC" + (note ? " — " + note : "")
      }]);
      talked = (saved && saved[0] && saved[0].interview_date) || when.toISOString();
    }

    return json(res, 200, {
      ok: true,
      action,
      stage,
      moved: Array.isArray(rows) ? rows.length : 0,
      interview: talked
    });
  } catch (e) {
    return json(res, 502, { error: String(e.message || e).slice(0, 200) });
  }
};

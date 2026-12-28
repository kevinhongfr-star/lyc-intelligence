export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.status(405).json({ ok: false, error: "POST only" });
    return;
  }
  let b = req.body;
  if (typeof b === "string") { try { b = JSON.parse(b); } catch { b = {}; } }
  b = b || {};
  const name = (b.name || "").trim(), email = (b.email || "").trim();
  if (!name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    res.status(400).json({ ok: false, error: "name and email are required" });
    return;
  }
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_KEY;
  if (!url || !key) {
    res.status(500).json({ ok: false, error: "not configured" });
    return;
  }
  const record = {
    entity_type: "gea_application",
    entity_id: crypto.randomUUID(),
    author_name: name.slice(0, 120),
    content: JSON.stringify({
      name: name.slice(0, 120),
      email: email.slice(0, 160),
      role: (b.role || "").slice(0, 240),
      facing: (b.facing || "").slice(0, 4000),
      heard: (b.heard || "").slice(0, 240),
      at: new Date().toISOString(),
      source: "lyc-intelligence/tea"
    }),
    visibility: "internal",
    tags: ["gea", email.slice(0, 160)]
  };
  try {
    const r = await fetch(url.replace(/\/$/, "") + "/rest/v1/notes", {
      method: "POST",
      headers: {
        "apikey": key,
        "Authorization": "Bearer " + key,
        "Content-Type": "application/json",
        "Prefer": "return=minimal"
      },
      body: JSON.stringify(record),
      signal: AbortSignal.timeout(25000)
    });
    if (!r.ok) {
      const t = await r.text();
      res.status(502).json({ ok: false, error: "store failed", detail: t.slice(0, 180) });
      return;
    }
    res.status(200).json({ ok: true });
  } catch (e) {
    res.status(502).json({ ok: false, error: "store failed" });
  }
}

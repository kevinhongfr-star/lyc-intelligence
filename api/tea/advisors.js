// GEA · live advisor list from Supabase (shared `notes` table, entity_type = 'gea_advisor').
// Same shape as the standalone GEA service; kept here so /tea is served same-origin from lyc-intelligence.app.
let cache = { at: 0, body: null };
const TTL = 5 * 60 * 1000;

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "s-maxage=120, stale-while-revalidate=600");
  if (cache.body && Date.now() - cache.at < TTL) {
    res.status(200).json(cache.body);
    return;
  }
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_KEY;
  if (!url || !key) {
    res.status(500).json({ ok: false, error: "not configured" });
    return;
  }
  try {
    const r = await fetch(
      url.replace(/\/$/, "") + "/rest/v1/notes?entity_type=eq.gea_advisor&select=content",
      { headers: { apikey: key, Authorization: "Bearer " + key }, signal: AbortSignal.timeout(30000) }
    );
    if (!r.ok) throw new Error("read " + r.status);
    const rows = await r.json();
    const advisors = rows
      .map((x) => { try { return JSON.parse(x.content); } catch { return null; } })
      .filter(Boolean)
      .sort((a, b) => b.ep - a.ep);
    const body = { ok: true, count: advisors.length, advisors };
    if (advisors.length) cache = { at: Date.now(), body };
    res.status(200).json(body);
  } catch (e) {
    if (cache.body) {
      res.status(200).json(cache.body);
      return;
    }
    res.status(503).json({ ok: false, error: "supabase unreachable" });
  }
}

// Places left per date. Reads the same tables registration writes to, so the
// calendar and the form can never disagree. Read-only, no keys in the page.
const FALLBACK_TABLE = 'b2c_leads';
const ACADEMY_TABLE = 'academy_registrations';
const CAPACITY = 15;

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store, max-age=0');
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    res.status(503).json({ error: 'not connected', counts: {} });
    return;
  }

  const headers = { apikey: key, Authorization: `Bearer ${key}` };

  async function read(table, field, filter) {
    try {
      const r = await fetch(`${url}/rest/v1/${table}?select=${field}&${filter}`, { headers });
      if (!r.ok) return [];
      const rows = await r.json();
      return Array.isArray(rows) ? rows.map(x => String(x[field] || '')) : [];
    } catch { return []; }
  }

  const [primary, fallback] = await Promise.all([
    read(ACADEMY_TABLE, 'date_choice', 'date_choice=not.is.null'),
    read(FALLBACK_TABLE, 'utm_campaign', 'utm_source=eq.the-academy&utm_campaign=not.is.null'),
  ]);

  const counts = {};
  for (const label of [...primary, ...fallback]) {
    if (!label) continue;
    counts[label] = (counts[label] || 0) + 1;
  }

  res.status(200).json({ capacity: CAPACITY, counts });
}

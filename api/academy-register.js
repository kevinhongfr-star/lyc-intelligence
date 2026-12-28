// Academy registration. Writes to Supabase. Server-side key, never in the page.
const TABLE = 'academy_registrations';
const FALLBACK_TABLE = 'b2c_leads';

function clean(v, max) {
  return String(v == null ? '' : v).replace(/\s+/g, ' ').trim().slice(0, max);
}

// Very light abuse guard: 5 submissions per IP per 10 minutes, per warm instance.
const HITS = new Map();
function tooMany(ip) {
  const now = Date.now();
  const win = 10 * 60 * 1000;
  const list = (HITS.get(ip) || []).filter(t => now - t < win);
  list.push(now);
  HITS.set(ip, list);
  if (HITS.size > 500) HITS.clear();
  return list.length > 5;
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (req.method !== 'POST') {
    res.status(405).json({ error: 'POST only' });
    return;
  }

  const ip = (req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'unknown';
  if (tooMany(ip)) {
    res.status(429).json({ error: 'Too many requests. Please try again later or email us directly.' });
    return;
  }

  let body = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch { body = {}; }
  }
  body = body || {};

  const row = {
    org: clean(body.org, 120),
    name: clean(body.name, 120),
    role: clean(body.role, 60),
    email: clean(body.email, 160).toLowerCase(),
    date_choice: clean(body.date_choice, 80),
    enrolment: clean(body.enrolment, 80),
    vacancy: clean(body.vacancy, 200),
    source: clean(body.source, 40) || 'the-academy',
    user_agent: clean(req.headers['user-agent'], 300),
  };

  if (!row.org || !row.name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(row.email)) {
    res.status(400).json({ error: 'Organisation, name and a valid work email are required.' });
    return;
  }

  const url2 = process.env.SUPABASE_URL;
  const key2 = process.env.SUPABASE_SERVICE_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url2 || !key2) {
    res.status(503).json({ error: 'Registration is not connected yet. Please email us directly.' });
    return;
  }

  try {
    let r = await fetch(`${url2}/rest/v1/${TABLE}`, {
      method: 'POST',
      headers: {
        apikey: key2,
        Authorization: `Bearer ${key2}`,
        'Content-Type': 'application/json',
        Prefer: 'return=representation',
      },
      body: JSON.stringify(row),
    });

    // Until the dedicated table exists, fall back to the existing leads table so
    // no enquiry is ever lost. Everything the form collects is still carried.
    let table = TABLE;
    if (r.status === 404) {
      table = FALLBACK_TABLE;
      const fallback = {
        name: row.name,
        email: row.email,
        source: 'the-academy',
        assessment_type: `${row.org} | ${row.role}${row.vacancy ? ' | vacancy: ' + row.vacancy : ''}`,
        utm_source: 'the-academy',
        utm_medium: row.enrolment,
        utm_campaign: row.date_choice,
        status: 'new',
      };
      r = await fetch(`${url2}/rest/v1/${FALLBACK_TABLE}`, {
        method: 'POST',
        headers: {
          apikey: key2,
          Authorization: `Bearer ${key2}`,
          'Content-Type': 'application/json',
          Prefer: 'return=representation',
        },
        body: JSON.stringify(fallback),
      });
    }

    if (r.status === 409) {
      // Same work email already on file: treat as received, do not scare the person.
      res.status(200).json({ ok: true, table, duplicate: true });
      return;
    }

    if (!r.ok) {
      const text = await r.text().catch(() => '');
      res.status(502).json({
        error: 'The request could not be saved. Please email us directly.',
        detail: `supabase ${r.status} ${text.slice(0, 200)}`,
      });
      return;
    }

    const saved = await r.json().catch(() => null);
    res.status(200).json({ ok: true, table, id: Array.isArray(saved) && saved[0] ? saved[0].id : null });
  } catch (e) {
    res.status(502).json({ error: 'The request could not be saved. Please email us directly.' });
  }
}

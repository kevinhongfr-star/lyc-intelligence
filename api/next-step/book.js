// /api/next-step/book — where a place at The Next Step is actually requested.
// Stores into Supabase `notes` (entity_type = nextstep_booking). No third party, no mail client needed.

import crypto from 'crypto';

const SB_URL = process.env.SUPABASE_URL || '';
const SB_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SERVICE_KEY || '';

const LIMIT = new Map();
function rate(ip) {
  const now = Date.now();
  const hits = (LIMIT.get(ip) || []).filter((t) => now - t < 3600_000);
  if (hits.length >= 8) return false;
  hits.push(now);
  LIMIT.set(ip, hits);
  return true;
}

const clean = (v, n) => String(v == null ? '' : v).trim().slice(0, n);

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method === 'OPTIONS') { res.status(204).end(); return; }
  if (req.method !== 'POST') { res.status(405).json({ ok: false, error: 'POST only' }); return; }

  const ip = (req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'unknown';
  if (!rate(ip)) {
    res.status(429).json({ ok: false, error: 'Too many requests from this connection. Write to contact@lyc-partners.ai instead.' });
    return;
  }

  const b = typeof req.body === 'string'
    ? (() => { try { return JSON.parse(req.body); } catch { return {}; } })()
    : (req.body || {});

  const email = clean(b.email, 160);
  const name = clean(b.name, 120);
  const company = clean(b.company, 160);
  const morning = clean(b.morning, 60);
  const pack = clean(b.pack, 80);
  const deciding = clean(b.deciding, 1200);
  const question = clean(b.question, 240);

  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    res.status(400).json({ ok: false, error: 'A working email is the only thing we need to come back to you.' });
    return;
  }

  const row = {
    entity_type: 'nextstep_booking',
    entity_id: crypto.randomUUID(),
    author_name: name || email,
    content: JSON.stringify({
      email, name, company, morning, pack, deciding, question,
      at: new Date().toISOString(),
      source: 'the-next-step',
    }),
  };

  try {
    const r = await fetch(SB_URL.replace(/\/$/, '') + '/rest/v1/notes', {
      method: 'POST',
      headers: {
        apikey: SB_KEY,
        Authorization: 'Bearer ' + SB_KEY,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal',
      },
      body: JSON.stringify(row),
    });
    if (!r.ok) throw new Error('store ' + r.status);
    res.status(200).json({ ok: true, id: row.entity_id, message: 'Received. A partner replies within two working days.' });
  } catch (e) {
    res.status(502).json({ ok: false, error: 'We could not save that. Email contact@lyc-partners.ai and it will be read.' });
  }
}

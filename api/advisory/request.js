// /api/advisory/request — where an introduction request actually lands.
// Stores into Supabase `notes` (entity_type = advisory_request). No third party.

import crypto from 'crypto';

const SB_URL = process.env.SUPABASE_URL || '';
const SB_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SERVICE_KEY || '';

const LIMIT = new Map();
function rate(ip) {
  const now = Date.now();
  const hits = (LIMIT.get(ip) || []).filter(t => now - t < 3600_000);
  if (hits.length >= 6) return false;
  hits.push(now); LIMIT.set(ip, hits);
  return true;
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method === 'OPTIONS') { res.status(204).end(); return; }
  if (req.method !== 'POST') { res.status(405).json({ ok: false, error: 'POST only' }); return; }

  const ip = (req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'unknown';
  if (!rate(ip)) { res.status(429).json({ ok: false, error: 'Too many requests from this connection. Try again later today.' }); return; }

  const b = typeof req.body === 'string' ? (() => { try { return JSON.parse(req.body); } catch { return {}; } })() : (req.body || {});
  const email = String(b.email || '').trim().slice(0, 160);
  const name = String(b.name || '').trim().slice(0, 120);
  const company = String(b.company || '').trim().slice(0, 120);
  const role = String(b.role || '').trim().slice(0, 160);
  const note = String(b.note || '').trim().slice(0, 1500);
  const kind = ['intro','apply','forum'].includes(String(b.kind||'intro')) ? String(b.kind||'intro') : 'intro';

  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    res.status(400).json({ ok: false, error: 'A working email is the only thing we need to come back to you.' });
    return;
  }

  const row = {
    entity_type: kind === 'apply' ? 'advisory_apply' : (kind === 'forum' ? 'advisory_forum' : 'advisory_request'),
    entity_id: crypto.randomUUID(),
    author_name: name || email,
    content: JSON.stringify({ email, name, company, role, note, at: new Date().toISOString(), kind })
  };

  try {
    const r = await fetch(SB_URL.replace(/\/$/, '') + '/rest/v1/notes', {
      method: 'POST',
      headers: {
        apikey: SB_KEY, Authorization: 'Bearer ' + SB_KEY,
        'Content-Type': 'application/json', Prefer: 'return=minimal'
      },
      body: JSON.stringify(row)
    });
    if (!r.ok) throw new Error('store ' + r.status);
    res.status(200).json({ ok: true, id: row.entity_id, message: 'Received. We come back within two working days, from a person.' });
  } catch (e) {
    res.status(502).json({ ok: false, error: 'We could not save that. Email us directly at kevin@lycpartners.com and it will be read.' });
  }
}

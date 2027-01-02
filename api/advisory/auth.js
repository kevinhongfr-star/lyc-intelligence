// /api/advisory/auth — the door into GEA.
// One code gets you in; the code decides whether you are a leader or an advisor.
// No password, ever. The session is an HttpOnly cookie signed server-side.

import {
  read, mint, setCookie, clearCookie, inviteId, memberId, readNote, writeNote, body, noStore, clean,
} from './_lib.js';

const TRIES = new Map();
function allow(ip) {
  const now = Date.now();
  const hits = (TRIES.get(ip) || []).filter((t) => now - t < 600_000);
  if (hits.length >= 40) return false;
  hits.push(now);
  TRIES.set(ip, hits);
  return true;
}

// codes can also be supplied straight from the environment, so the product can
// open before any data exists: GEA_CODES="GEA-KH-2601:Kevin Hong:leader:0"
function envCodes() {
  const raw = process.env.GEA_CODES || '';
  const out = {};
  raw.split(',').map((s) => s.trim()).filter(Boolean).forEach((line) => {
    const [code, name, role, ep] = line.split(':');
    if (code) out[code.toUpperCase()] = { name: name || 'GEA member', role: role || 'leader', ep: Number(ep) || 0, active: true };
  });
  return out;
}

export default async function handler(req, res) {
  noStore(res);

  if (req.method === 'GET') {
    const s = read(req);
    res.status(200).json(s
      ? { ok: true, name: s.n, role: s.role, email: s.e, ep: s.ep || 0 }
      : { ok: false });
    return;
  }

  if (req.method === 'DELETE' || (req.method === 'POST' && body(req).logout)) {
    clearCookie(res);
    res.status(200).json({ ok: true, signedIn: false });
    return;
  }

  if (req.method !== 'POST') { res.status(405).json({ ok: false, error: 'POST only' }); return; }

  const ip = (req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'unknown';
  if (!allow(ip)) { res.status(429).json({ ok: false, error: 'Too many attempts from this connection. Try again in ten minutes.' }); return; }

  const b = body(req);
  const code = clean(b.code, 48).toUpperCase();
  if (!code) { res.status(400).json({ ok: false, error: 'A code is needed to open your board.' }); return; }

  let member = envCodes()[code] || null;

  if (!member) {
    const seeded = await readNote('gea_invite', inviteId(code));
    if (seeded && seeded.active !== false) {
      member = {
        name: clean(seeded.name, 120),
        role: seeded.role === 'advisor' ? 'advisor' : 'leader',
        email: clean(seeded.email, 160),
        ep: Number(seeded.ep) || 0,
      };
    }
  }

  if (!member) {
    res.status(401).json({ ok: false, error: 'That code does not open anything here. Ask Kevin for a fresh one.' });
    return;
  }

  const email = member.email || `${code.toLowerCase()}@gea.local`;
  const member_uuid = memberId(email);
  const session = { e: email, n: member.name, role: member.role, ep: member.ep || 0, m: member_uuid };

  // keep a member record so the feed and the points ledger have somewhere to point
  const existing = await readNote('gea_member', member_uuid);
  if (!existing) {
    await writeNote('gea_member', member_uuid, member.name, {
      email, name: member.name, role: member.role, ep: member.ep || 0,
      joined: new Date().toISOString(),
    }, { role: member.role });
  }

  setCookie(res, mint(session));
  res.status(200).json({ ok: true, name: member.name, role: member.role, ep: member.ep || 0 });
}

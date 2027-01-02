// Shared plumbing for the GEA advisory endpoints.
// Everything runs server-side against Supabase with the service key; the browser
// only ever holds an HttpOnly session cookie. No public database key in the page.

import crypto from 'crypto';

const SB_URL = process.env.SUPABASE_URL || 'https://rnnlteyqmtxkzllbohuu.supabase.co';
const SB_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SERVICE_KEY || '';
const SECRET = process.env.GEA_SESSION_SECRET || process.env.SUPABASE_SERVICE_ROLE_KEY || 'gea-dev-secret';
const COOKIE = 'gea_sid';
const DAYS = 30;

export const POINTS = {
  seat: 40,        // chosen onto a committee
  advice: 12,      // a piece of advice delivered
  milestone: 60,   // mentee hit a stated milestone
  tenure6: 25,     // six months served without renewal
  renew: 30,       // term renewed
};

/* ---------- ids ---------- */
const NS = '0b3f0f4a-6c9e-4a63-9a2d-1f1d2a2e6c11';
function nsBytes() {
  return Buffer.from(NS.replace(/-/g, ''), 'hex');
}
export function uuid5(name) {
  const h = crypto.createHash('sha1').update(nsBytes()).update(String(name)).digest();
  const b = Buffer.from(h.subarray(0, 16));
  b[6] = (b[6] & 0x0f) | 0x50;
  b[8] = (b[8] & 0x3f) | 0x80;
  const x = b.toString('hex');
  return `${x.slice(0, 8)}-${x.slice(8, 12)}-${x.slice(12, 16)}-${x.slice(16, 20)}-${x.slice(20)}`;
}
export const memberId = (email) => uuid5('member:' + String(email || '').toLowerCase().trim());
export const inviteId = (code) => uuid5('invite:' + String(code || '').trim().toUpperCase());
export const advisorId = (ep) => uuid5('advisor:' + String(ep));

/* ---------- supabase ---------- */
export async function sb(path, { method = 'GET', body, prefer } = {}) {
  const r = await fetch(`${SB_URL}/rest/v1/${path}`, {
    method,
    headers: {
      apikey: SB_KEY,
      Authorization: `Bearer ${SB_KEY}`,
      'Content-Type': 'application/json',
      ...(prefer ? { Prefer: prefer } : {}),
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });
  const text = await r.text();
  let data = null;
  try { data = text ? JSON.parse(text) : null; } catch { data = text; }
  return { ok: r.ok, status: r.status, data };
}

export function noteRow({ type, id, name, content, tags }) {
  return {
    entity_type: type,
    entity_id: id,
    author_name: name || 'GEA',
    visibility: 'internal',
    content: JSON.stringify(content),
    tags: tags || {},
  };
}

export async function readNote(type, id) {
  const q = `notes?entity_type=eq.${type}&entity_id=eq.${id}&select=content,created_at,id&order=created_at.desc&limit=1`;
  const { ok, data } = await sb(q);
  if (!ok || !Array.isArray(data) || !data.length) return null;
  try { return JSON.parse(data[0].content); } catch { return null; }
}

export async function writeNote(type, id, name, content, tags) {
  const { ok, status, data } = await sb('notes', {
    method: 'POST',
    body: noteRow({ type, id, name, content, tags }),
    prefer: 'return=minimal',
  });
  return { ok, status, data };
}

/* ---------- session cookie ---------- */
const b64 = (s) => Buffer.from(s).toString('base64url');
const unb64 = (s) => Buffer.from(s, 'base64url').toString('utf8');
function sign(payload) {
  return crypto.createHmac('sha256', SECRET).update(payload).digest('base64url');
}
export function mint(member) {
  const body = b64(JSON.stringify({ ...member, exp: Date.now() + DAYS * 864e5 }));
  return `${body}.${sign(body)}`;
}
export function read(req) {
  const raw = (req.headers.cookie || '').split(';').map((x) => x.trim()).find((x) => x.startsWith(COOKIE + '='));
  if (!raw) return null;
  const v = decodeURIComponent(raw.slice(COOKIE.length + 1));
  const [body, sig] = v.split('.');
  if (!body || !sig) return null;
  if (sign(body) !== sig) return null;
  try {
    const p = JSON.parse(unb64(body));
    if (!p.exp || p.exp < Date.now()) return null;
    return p;
  } catch { return null; }
}
export function setCookie(res, value) {
  res.setHeader('Set-Cookie',
    `${COOKIE}=${encodeURIComponent(value)}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${DAYS * 86400}`);
}
export function clearCookie(res) {
  res.setHeader('Set-Cookie', `${COOKIE}=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0`);
}

/* ---------- misc ---------- */
export function body(req) {
  if (typeof req.body === 'string') { try { return JSON.parse(req.body); } catch { return {}; } }
  return req.body || {};
}
export function noStore(res) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');
}
export function clean(s, n = 200) {
  return String(s == null ? '' : s).replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, n);
}

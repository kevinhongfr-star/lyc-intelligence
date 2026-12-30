// /the-academy, /tea (Global Executive Advisory) and the client portal path (/dex-ai-corporate) are gated.
// The rest of NEXUS is untouched.
export const config = { matcher: ['/the-academy', '/the-academy/:path*', '/dex-ai-corporate', '/global-executive-advisory', '/global-executive-advisory/:path*', '/gea/:path*'] };

const enc = new TextEncoder();
const LOGIN_ACADEMY = '/the-academy-login';
const LOGIN_APP = '/login';

async function valid(token, secret) {
  const parts = String(token || '').split('.');
  if (parts.length !== 3) return false;
  const [v, exp, sig] = parts;
  if (v !== 'v1' || !/^\d+$/.test(exp)) return false;
  if (Number(exp) < Math.floor(Date.now() / 1000)) return false;
  const key = await crypto.subtle.importKey(
    'raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']
  );
  const mac = await crypto.subtle.sign('HMAC', key, enc.encode(`${v}.${exp}`));
  const hex = [...new Uint8Array(mac)].map(b => b.toString(16).padStart(2, '0')).join('');
  if (hex.length !== sig.length) return false;
  let diff = 0;
  for (let i = 0; i < hex.length; i++) diff |= hex.charCodeAt(i) ^ sig.charCodeAt(i);
  return diff === 0;
}

export default async function middleware(req) {
  const url = new URL(req.url);
  // Global Executive Advisory: open while it is being reviewed, no passcode.
  // Set GEA_LOCKED=1 in the project environment to put the passcode back.
  if (
    !process.env.GEA_LOCKED &&
    (url.pathname === '/global-executive-advisory' ||
      url.pathname.startsWith('/global-executive-advisory/') ||
      url.pathname.startsWith('/gea/') ||
      url.pathname === '/api/tea/advisors' ||
      url.pathname === '/api/tea/apply')
  ) return;

  const secret = process.env.SESSION_SECRET || '';
  const cookie = req.headers.get('cookie') || '';
  const m = cookie.match(/(?:^|;\s*)lyc_session=([^;]+)/);
  if (secret && m && (await valid(decodeURIComponent(m[1]), secret))) return;

  const next = url.pathname + url.search;
  const LOGIN = url.pathname.startsWith('/dex-ai-corporate') ? LOGIN_APP : LOGIN_ACADEMY;
  const target = new URL(LOGIN, url.origin);
  if (next && next !== '/') target.searchParams.set('next', next);
  return Response.redirect(target.toString(), 302);
}

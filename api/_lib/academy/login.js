import crypto from 'node:crypto';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'POST only' });
    return;
  }

  let body = req.body;
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch { body = {}; }
  }
  const code = String((body && body.code) || '').trim();
  const secret = process.env.SESSION_SECRET || '';

  const allowed = [
    ['kevin', process.env.CODE_KEVIN || ''],
    ['sam', process.env.CODE_SAM || ''],
  ];
  const hit = allowed.find(([, c]) => c && code && c === code);

  if (!hit || !secret) {
    await new Promise(r => setTimeout(r, 400));
    res.status(401).json({ error: 'not allowed' });
    return;
  }

  const exp = Math.floor(Date.now() / 1000) + 60 * 60 * 24 * 30;
  const payload = `v1.${exp}`;
  const sig = crypto.createHmac('sha256', secret).update(payload).digest('hex');
  res.setHeader(
    'Set-Cookie',
    `lyc_session=${payload}.${sig}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=2592000`
  );
  res.status(200).json({ ok: true, who: hit[0] });
}

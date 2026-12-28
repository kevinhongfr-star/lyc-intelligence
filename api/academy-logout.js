export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader(
    'Set-Cookie',
    'lyc_session=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0'
  );
  res.status(200).json({ ok: true });
}

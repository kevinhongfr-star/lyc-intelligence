import { Readable } from "node:stream";

// Streams an interview clip from the podcast host through this domain.
// The page carries COEP: require-corp, so media served cross-origin without a
// CORP header is refused by the browser. Same-origin proxy fixes that, and it
// keeps the podcast host behind a whitelist rather than becoming an open proxy.
export const config = { api: { bodyParser: false } };

export default async function handler(req, res) {
  const raw = Array.isArray(req.query.u) ? req.query.u[0] : req.query.u;
  if (!raw) { res.status(400).json({ ok: false, error: "u required" }); return; }

  let url;
  try { url = new URL(raw); } catch { res.status(400).json({ ok: false, error: "bad url" }); return; }
  if (!/^https:$/.test(url.protocol) || !/(^|\.)ausha\.co$/.test(url.hostname)) {
    res.status(403).json({ ok: false, error: "host not allowed" }); return;
  }

  const range = req.headers.range || "bytes=0-";
  const ac = new AbortController();
  const timer = setTimeout(() => ac.abort(), 20000);

  let up;
  try {
    up = await fetch(url.toString(), {
      headers: { Range: range, Referer: "https://podcast.ausha.co/", "User-Agent": "Mozilla/5.0" },
      redirect: "follow",
      signal: ac.signal
    });
  } catch {
    clearTimeout(timer);
    res.status(504).json({ ok: false, error: "upstream timeout" });
    return;
  }
  clearTimeout(timer);

  if (!/^https?:$/.test(new URL(up.url).protocol) || !/(^|\.)ausha\.[a-z.]+$/.test(new URL(up.url).hostname)) {
    res.status(403).json({ ok: false, error: "redirect not allowed" });
    return;
  }
  if (!up.ok && up.status !== 206) { res.status(502).json({ ok: false, error: "upstream " + up.status }); return; }

  res.status(up.status);
  res.setHeader("Content-Type", up.headers.get("content-type") || "audio/mpeg");
  for (const h of ["content-length", "content-range", "accept-ranges", "etag", "last-modified"]) {
    const v = up.headers.get(h);
    if (v) res.setHeader(h, v);
  }
  res.setHeader("Cache-Control", "public, max-age=86400, s-maxage=86400");
  res.setHeader("Cross-Origin-Resource-Policy", "same-origin");
  res.setHeader("Accept-Ranges", "bytes");

  if (req.method === "HEAD" || !up.body) { res.end(); return; }
  Readable.fromWeb(up.body).pipe(res);
}

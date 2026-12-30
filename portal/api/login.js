const { clients, ADMIN_CODES, PARTNER_CODES, CLIENTS_OPEN, AUTO_STAFF, cookieHeader, json } = require("../lib/portal");

// Best-effort brute-force throttle: 10 bad codes per IP per 10 minutes.
const FAILS = global.__lycFails || (global.__lycFails = new Map());
const WINDOW = 10 * 60 * 1000, MAXFAIL = 10;
const clientIp = (req) => String((req.headers["x-forwarded-for"] || "").split(",")[0].trim() || "unknown");

module.exports = async (req, res) => {
  if (req.method !== "POST") return json(res, 405, { error: "POST only" });
  let body = {};
  try { body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body || {}; } catch (e) {}
  const ip = clientIp(req);
  const rec = FAILS.get(ip);
  if (rec && rec.n >= MAXFAIL && Date.now() - rec.t < WINDOW) {
    return json(res, 429, { error: "Too many attempts. Try again in a few minutes." });
  }
  const code = String(body.code || "").trim();

  // Preview: the portal is private to LYC, so staff get in on a click. Client codes are unaffected.
  if (!code && AUTO_STAFF) {
    const cl = clients().map((c) => ({ id: c.id, name: c.name }));
    res.setHeader("Set-Cookie", cookieHeader({ role: "admin", client: null, name: "LYC Partners" }));
    return json(res, 200, { me: { role: "admin", client_id: null, client_name: "LYC Partners" }, clients: cl });
  }
  if (!code) return json(res, 400, { error: "Access code required." });

  const upper = code.toUpperCase();
  if (ADMIN_CODES.map((c) => c.toUpperCase()).includes(upper)) {
    const cl = clients().map((c) => ({ id: c.id, name: c.name }));
    res.setHeader("Set-Cookie", cookieHeader({ role: "admin", client: null, name: "LYC Partners" }));
    return json(res, 200, { me: { role: "admin", client_id: null, client_name: "LYC Partners" }, clients: cl });
  }

  if (PARTNER_CODES.map((c) => c.toUpperCase()).includes(upper)) {
    const cl = clients().map((c) => ({ id: c.id, name: c.name }));
    res.setHeader("Set-Cookie", cookieHeader({ role: "partner", client: null, name: "Sam" }));
    return json(res, 200, { me: { role: "partner", client_id: null, client_name: "Sam" }, clients: cl });
  }

  const hit = clients().find((c) => (c.codes || []).map((x) => x.toUpperCase()).includes(upper));
  if (hit && !CLIENTS_OPEN) {
    return json(res, 403, { error: "Client access is not open yet. LYC will send your link when it is." });
  }
  if (!hit) {
    const r = FAILS.get(ip) || { n: 0, t: Date.now() };
    if (Date.now() - r.t > WINDOW) { r.n = 0; r.t = Date.now(); }
    r.n += 1; FAILS.set(ip, r);
    return json(res, 401, { error: "That code is not recognised." });
  }

  res.setHeader("Set-Cookie", cookieHeader({ role: "client", client: hit.id, name: hit.name }));
  return json(res, 200, {
    me: { role: "client", client_id: hit.id, client_name: hit.name },
    clients: [{ id: hit.id, name: hit.name }]
  });
};

// Shared server-side helpers. Never imported by the browser.
const crypto = require("crypto");

const SB_URL = process.env.SUPABASE_URL || "https://rnnlteyqmtxkzllbohuu.supabase.co";
const SB_KEY = process.env.SUPABASE_SERVICE_KEY || "";
const APP_SECRET = process.env.APP_SECRET || "lyc-portal-2026-hk";
const COOKIE = "lyc_s";
const TTL_HOURS = 12;

// ── clients ───────────────────────────────────────────────────────────────
// Override any of this with env LYC_CLIENTS (JSON array).
// Each client: { id, name, codes: ["CODE"], mandates: ["uuid", ...] }
const DEFAULT_CLIENTS = [
  {
    id: "anya",
    name: "Anya Tech",
    codes: ["ANYA-2026"],
    // Confirmed by Kevin 28 Dec: France search + Spain search, one mandate each.
    mandates: [
      "ac158142-f983-44c7-b2ea-2ae43dc8156b",
      "4aee3d96-433b-4d20-8f34-2cd5906ad939"
    ]
  },
  {
    id: "pandrol",
    name: "Pandrol",
    codes: ["PANDROL-2026"],
    // Engineering search + Sales Director search. c5dfa26c (Principal Product Manager) is empty and unlinked.
    mandates: [
      "b4b9ea56-5a20-400f-9854-92f8a8eae387",
      "88b6ab44-ca0a-4996-a75f-6171b9f89bc2"
    ]
  },
  {
    id: "apptimber",
    name: "APP Timber",
    codes: ["TIMBER-2026"],
    mandates: ["71084d98-e272-4d49-9a31-0c31992fa4ca"]
  },
  {
    id: "cmcp",
    name: "CMPC",
    codes: ["CMPC-2026"],
    mandates: ["45437060-3cba-4856-9089-22f06b21d336"]
  },
  {
    id: "mantu",
    name: "Mantu",
    codes: ["MANTU-2026"],
    mandates: ["5d172b2b-a7cd-46b5-9e21-f4bb31acd3aa"]
  },
  {
    id: "ebratheneum",
    name: "EBR Atheneum",
    codes: ["EBR-2026"],
    mandates: ["8a87706a-bbc9-44a9-93c5-e50854304c6e"]
  },
  {
    id: "zeno",
    name: "Zeno / Kunbao",
    codes: ["ZENO-2026"],
    mandates: ["1e76da3d-8ed9-43d3-99fe-2f585f9c76cc"]
  }
];

const ADMIN_CODES = (process.env.LYC_ADMIN_CODES || "LYC-ADMIN-2026").split(",").map((s) => s.trim());
// Partners see every account but are not administrators.
const PARTNER_CODES = (process.env.LYC_PARTNER_CODES || "LYC-SAM-2026").split(",").map((s) => s.trim()).filter(Boolean);
// Client sign-in stays shut until PORTAL_CLIENTS_OPEN=1 is set in Vercel.
const CLIENTS_OPEN = String(process.env.PORTAL_CLIENTS_OPEN || "0") === "1";
// Preview mode: while LYC is the only user, staff arrive with a click and no code.
// Set PORTAL_AUTO_STAFF=0 in Vercel to put the code wall back. Client codes stay shut either way.
const AUTO_STAFF = String(process.env.PORTAL_AUTO_STAFF || "1") === "1";
const isStaff = (role) => role === "admin" || role === "partner";

function clients() {
  if (process.env.LYC_CLIENTS) {
    try { return JSON.parse(process.env.LYC_CLIENTS); } catch (e) {}
  }
  return DEFAULT_CLIENTS;
}

// ── supabase ──────────────────────────────────────────────────────────────
// Supabase has stalled twice this week (every table, 12-40s). A read that cannot finish in
// SB_MS fails instead of holding the request open, so the caller can fall back to the
// build-time snapshot. Never let a database hiccup become a page that takes a minute.
const SB_MS = Number(process.env.SB_TIMEOUT_MS || 14000);
const signal = (ms) => (typeof AbortSignal !== "undefined" && AbortSignal.timeout ? AbortSignal.timeout(ms) : undefined);

async function sb(path) {
  const r = await fetch(SB_URL + "/rest/v1/" + path, {
    headers: { apikey: SB_KEY, Authorization: "Bearer " + SB_KEY, Accept: "application/json" },
    signal: signal(SB_MS)
  });
  if (!r.ok) throw new Error("supabase " + r.status + " " + (await r.text()).slice(0, 200));
  return r.json();
}

// Paginated read: PostgREST caps a page at 1000 rows.
async function sbAll(path, maxPages) {
  const out = [];
  const pages = maxPages || 8;
  for (let i = 0; i < pages; i++) {
    const from = i * 1000;
    const r = await fetch(SB_URL + "/rest/v1/" + path, {
      headers: {
        apikey: SB_KEY, Authorization: "Bearer " + SB_KEY, Accept: "application/json",
        Range: from + "-" + (from + 999), "Range-Unit": "items"
      },
      signal: signal(SB_MS + 1500)
    });
    if (!r.ok) {
      if (i === 0) throw new Error("supabase " + r.status + " " + (await r.text()).slice(0, 200));
      break;
    }
    const rows = await r.json();
    if (!Array.isArray(rows) || !rows.length) break;
    out.push.apply(out, rows);
    if (rows.length < 1000) break;
  }
  return out;
}

// One page of rows plus the total count for the same filter (one scan).
async function sbPage(path, size, from) {
  const start = from || 0;
  const r = await fetch(SB_URL + "/rest/v1/" + path, {
    headers: {
      apikey: SB_KEY, Authorization: "Bearer " + SB_KEY, Accept: "application/json",
      Prefer: "count=exact", Range: start + "-" + (start + (size || 10) - 1), "Range-Unit": "items"
    },
    signal: signal(SB_MS + 1500)
  });
  if (!r.ok) throw new Error("supabase " + r.status + " " + (await r.text()).slice(0, 160));
  const total = Number(((r.headers.get("content-range") || "0/0").split("/")[1]) || 0);
  const rows = await r.json();
  return { rows: Array.isArray(rows) ? rows : [], total };
}

// ── session cookie (HMAC, HttpOnly) ───────────────────────────────────────
function sign(payload) {
  const body = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const mac = crypto.createHmac("sha256", APP_SECRET).update(body).digest("base64url");
  return body + "." + mac;
}

function verify(token) {
  if (!token || token.indexOf(".") < 0) return null;
  const [body, mac] = token.split(".");
  const good = crypto.createHmac("sha256", APP_SECRET).update(body).digest("base64url");
  if (mac.length !== good.length || !crypto.timingSafeEqual(Buffer.from(mac), Buffer.from(good))) return null;
  try {
    const p = JSON.parse(Buffer.from(body, "base64url").toString());
    if (!p.exp || p.exp < Date.now()) return null;
    return p;
  } catch (e) { return null; }
}

function readSession(req) {
  const raw = req.headers.cookie || "";
  const hit = raw.split(";").map((s) => s.trim()).find((s) => s.startsWith(COOKIE + "="));
  return hit ? verify(decodeURIComponent(hit.slice(COOKIE.length + 1))) : null;
}

function cookieHeader(payload) {
  const ttl = TTL_HOURS * 3600;
  return `${COOKIE}=${encodeURIComponent(sign(Object.assign({}, payload, { exp: Date.now() + ttl * 1000 })))}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${ttl}`;
}

const clearCookie = `${COOKIE}=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0`;

function json(res, code, obj, headers) {
  res.statusCode = code;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  if (headers) Object.keys(headers).forEach((k) => res.setHeader(k, headers[k]));
  res.end(JSON.stringify(obj));
}

module.exports = { clients, ADMIN_CODES, PARTNER_CODES, CLIENTS_OPEN, AUTO_STAFF, isStaff, sb, sbAll, sbPage, readSession, cookieHeader, clearCookie, json };

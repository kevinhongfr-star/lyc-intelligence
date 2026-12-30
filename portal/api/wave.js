const { clients, sb, readSession, json } = require("../lib/portal");

const inList = (a) => "(" + a.map((x) => '"' + String(x).replace(/"/g, "") + '"').join(",") + ")";

function bandKey(b, s) {
  const n = s == null || s === "" ? null : Number(s);
  if (n != null && !isNaN(n)) return n >= 75 ? "gold" : n >= 60 ? "silver" : "below";
  const k = String(b || "").toLowerCase();
  if (k === "green" || k === "good") return "gold";
  if (k === "blue" || k === "fair") return "silver";
  if (k) return "below";
  return "";
}

function yearOf(v) {
  const m = String(v == null ? "" : v).match(/(19|20)\d{2}/);
  return m ? Number(m[0]) : null;
}

module.exports = async (req, res) => {
  const s = readSession(req);
  if (!s) return json(res, 401, { error: "not signed in" });

  const q = new URLSearchParams((req.url || "").split("?")[1] || "");
  const mandate = q.get("mandate");
  const offset = Math.max(0, parseInt(q.get("offset") || "0", 10) || 0);
  const limit = Math.min(40, Math.max(8, parseInt(q.get("limit") || "24", 10) || 24));

  const all = clients();
  const want = q.get("client");
  const staff = s.role === "admin" || s.role === "partner";
  const asClient = staff && q.get("as") === "1" && want;
  const scope = staff ? (want ? all.filter((c) => c.id === want) : all) : all.filter((c) => c.id === s.client);
  const ids = [];
  scope.forEach((c) => (c.mandates || []).forEach((m) => { if (ids.indexOf(m) === -1) ids.push(m); }));
  if (!mandate || ids.indexOf(mandate) === -1) return json(res, 403, { error: "unknown mandate" });

  try {
    const rows = await sb(`candidate_pipeline?select=id,contact_id,score,score_band,updated_at&mandate_id=eq.${mandate}&stage=eq.WAVE&order=score.desc.nullslast&limit=${limit + 1}&offset=${offset}`);
    const list = Array.isArray(rows) ? rows : [];
    const hasMore = list.length > limit;
    const page = list.slice(0, limit);
    const contactIds = [...new Set(page.map((r) => r.contact_id).filter(Boolean))];

    let contacts = [];
    if (contactIds.length) {
      contacts = await sb(`contacts?select=id,name,headline,current_title,current_company,company_name,city,country,location,years_of_experience,avatar_url,career_history&id=in.${inList(contactIds)}`).catch(() => []);
    }
    const cMap = new Map((Array.isArray(contacts) ? contacts : []).map((c) => [c.id, c]));

    const items = page.map((p) => {
      const c = cMap.get(p.contact_id) || {};
      const career = Array.isArray(c.career_history) ? c.career_history : [];
      const firstYear = career.reduce((m, r) => {
        const y = yearOf(r.start);
        return y && (!m || y < m) ? y : m;
      }, null);
      const yrs = c.years_of_experience || (firstYear ? Math.max(1, new Date().getFullYear() - firstYear) : null);
      const company = c.current_company || c.company_name || (String(c.headline || "").split(/\s+at\s+/i)[1] || "");
      return {
        id: p.id,
        name: c.name || "Profile",
        headline: c.headline || c.current_title || "",
        company,
        location: [c.city, c.country].filter(Boolean).join(", ") || c.location || "",
        years: yrs,
        score: staff && !asClient && p.score != null ? Math.round(p.score) : null,
        band: staff && !asClient ? bandKey(p.score_band, p.score) : "",
        stage: "Wave",
        photo_url: c.avatar_url || "",
        thin: p.score == null && !c.headline && !c.current_title
      };
    });

    return json(res, 200, { items, hasMore, offset, next: offset + items.length, mandate });
  } catch (e) {
    return json(res, 500, { error: String((e && e.message) || e) });
  }
};

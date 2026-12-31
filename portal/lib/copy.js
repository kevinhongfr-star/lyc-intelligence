// Writes the candidate introduction. One file, one job: turn the record we hold plus the brief
// we are working to into plain sentences a client can read, in the house voice. No LinkedIn
// summary is reused, and the same person put forward for a different search gets a different
// introduction, because the closing thread is the brief's, not the candidate's.
const S = require("./copy.settings");

// ── small helpers ─────────────────────────────────────────────────────────
function fill(frame, slots) {
  return String(frame || "").replace(/\{(\w+)\}/g, (m, k) => (slots[k] == null ? "" : String(slots[k])));
}

function trim(t, n) {
  const x = String(t || "").replace(/\s+/g, " ").trim();
  if (!x) return "";
  if (x.length <= n) return x;
  const head = x.slice(0, n);
  const stop = Math.max(head.lastIndexOf(". "), head.lastIndexOf("; "), head.lastIndexOf(", "));
  if (stop > n * 0.55) return head.slice(0, stop + 1).replace(/[,;]$/, ".");
  return head.replace(/[\s,;:]+\S*$/, "") + "…";
}

function stripBanned(t) {
  let x = String(t || "");
  S.banned.forEach((b) => {
    x = x.replace(new RegExp("(^|[^a-z])" + b.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "([^a-z]|$)", "gi"), " ");
  });
  return x.replace(/\s+/g, " ").replace(/\s+([,.;])/g, "$1").replace(/^[\s,;:]+/, "").trim();
}

function sentence(t) {
  const x = stripBanned(t).replace(/\s+/g, " ").replace(/\.{2,}/g, ".").trim();
  if (!x) return "";
  const capped = x.charAt(0).toUpperCase() + x.slice(1);
  return /[.!?…]$/.test(capped) ? capped : capped + ".";
}

function first(name) {
  const n = String(name || "").trim();
  if (!n) return "This candidate";
  if (/[\u4e00-\u9fa5]/.test(n)) return n;
  const parts = n.split(/\s+/);
  if (parts.length === 1) return parts[0];
  const last = parts[parts.length - 1];
  if (/(jr|sr|ii|iii|iv|phd|mba)$/i.test(last) && parts.length > 2) return parts.slice(0, -1).join(" ");
  return parts[0];
}

function article(noun) {
  return /^[aeiou]/i.test(String(noun || "")) ? "an " : "a ";
}

function cleanOrg(s) {
  const x = String(s || "").replace(/\s+/g, " ").replace(/[.,;:]+$/, "").trim();
  if (x.length <= 44) return x;
  const legal = x.match(/^(.*?)\s(?:GmbH|AG|SA|SAS|SARL|LLC|Ltd|Limited|Inc|BV|NV|SpA|Srl|Pty|Corp|Corporation|Co)\b/i);
  if (legal && legal[1].length >= 6) return legal[1].trim();
  return x.slice(0, 44).replace(/\s+\S*$/, "").replace(/[-–,]$/, "");
}

function roles(n) {
  return n === 1 ? "1 role" : n + " roles";
}

// ── what kind of leader is this ───────────────────────────────────────────
function functionOf(c) {
  const hay = [c.headline, (c.experience || []).slice(0, 4).map((r) => r.role).join(" ")].filter(Boolean).join(" ");
  return S.functions.find((f) => f.re.test(hay)) || S.defaultFunction;
}

// ── what the brief is actually about ──────────────────────────────────────
// Only words from the house capability list are ever named as "what this search needs". A
// mandate's own jargon, and the client's name, never end up in a sentence about a candidate.
function capabilitiesOf(b) {
  if (!b) return [];
  const text = String(b.mustText || "") + " " + String(b.ideal || "") + " " + String(b.jd || "").slice(0, 6000);
  // Accents and casing are normalised so a Spanish or German brief is read the same way.
  const low = " " + text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9&+ ]+/g, " ").replace(/\s+/g, " ") + " ";
  const out = [];
  S.capabilities.forEach((cap) => {
    let n = 0;
    (cap.alts || [cap.en]).forEach((alt) => {
      const a = String(alt).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      if (a.length < 3) return;
      n += low.split(a).length - 1;
    });
    if (n > 0) out.push({ cap: cap.en, n });
  });
  return out.sort((a, b2) => b2.n - a.n).map((x) => x.cap).slice(0, 3);
}

// ── the numbers in the record ─────────────────────────────────────────────
function moneyIn(text) {
  const t = String(text || "");
  const m = t.match(S.money);
  if (!m) return null;
  const value = m[0].replace(/\s+/g, "");
  const around = t.slice(Math.max(0, (m.index || 0) - 60), (m.index || 0) + m[0].length + 60);
  const kind = S.metrics.find((k) => k.nouns.test(around));
  if (!kind) return null;
  return { k: kind.k, rank: kind.rank, phrase: value + " of " + kind.label, value };
}

function peopleIn(text) {
  const t = String(text || "");
  for (const re of S.people) {
    const m = t.match(re);
    if (m && m[1] && Number(String(m[1]).replace(/[^\d]/g, "")) >= 5) {
      return { k: "people", rank: 1.5, phrase: "a team of " + m[1].replace(/,$/, ""), value: m[1] };
    }
  }
  return null;
}

function sitesIn(text) {
  const t = String(text || "");
  const out = [];
  let m;
  S.sites.lastIndex = 0;
  const words = ["one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];
  while ((m = S.sites.exec(t)) && out.length < 2) {
    const n = m[1].toLowerCase();
    const num = /^\d+$/.test(n) ? n : String(words.indexOf(n) + 1);
    if (Number(num) < 2) continue;
    out.push({ k: "sites", rank: 3, phrase: num + " " + m[2].toLowerCase(), value: num });
  }
  return out;
}

function growthIn(text) {
  const m = String(text || "").match(S.growth);
  return m && Number(m[1]) >= 5 ? { k: "growth", rank: 2.6, phrase: m[1] + "% growth", value: m[1] } : null;
}

function shareIn(text) {
  const m = String(text || "").match(S.share);
  return m && Number(m[1]) >= 3 ? { k: "share", rank: 2.4, phrase: m[1] + "% market share", value: m[1] } : null;
}

function signalsFrom(text) {
  const all = [moneyIn(text), peopleIn(text), shareIn(text), growthIn(text)].filter(Boolean).concat(sitesIn(text));
  const seen = new Set();
  return all
    .filter((s) => (seen.has(s.k + s.value) ? false : (seen.add(s.k + s.value), true)))
    .sort((a, b) => a.rank - b.rank)
    .slice(0, 2);
}

// ── the writer ────────────────────────────────────────────────────────────
function writeIntro(c, b, ctx) {
  const F = S.frames;
  const L = S.limits;
  const fn = functionOf(c);
  const name = first(c.name);
  const list = (c.experience || []).filter((r) => r && (r.role || r.org));
  const tenure = c.tenure || {};
  const years = c.years || null;
  const place = String(c.location || "").replace(/\s+/g, " ");
  const mandate = (ctx && ctx.mandate) || "this search";
  const nowRole = list.find((r) => r.now) || list[0] || null;
  const org = cleanOrg((nowRole && nowRole.org) || c.company || "");
  const avg = tenure.avg && list.length > 1 ? tenure.avg : null;

  // NOW — where they sit, said without borrowing the headline.
  const titleHasOrg = !!(nowRole && nowRole.role && org && nowRole.role.toLowerCase().indexOf(org.toLowerCase().split(" ")[0]) > -1);
  const nowPhrase = nowRole && nowRole.role && org
    ? (titleHasOrg ? "currently " + nowRole.role : fill(F.nowCurrent, { title: nowRole.role, org }))
    : org ? fill(F.nowPast, { title: c.headline || "a senior seat", org }) : fill(F.nowAlone, { roles: roles(list.length || 1) });

  // TRACK — the shape of the career. The longest single-house run is computed, never asserted.
  const byOrg = new Map();
  list.forEach((r) => {
    const k = String(r.org || "").toLowerCase().trim();
    if (!k) return;
    const e = byOrg.get(k) || { org: cleanOrg(r.org), first: null, last: null, n: 0 };
    e.n += 1;
    if (r.from && (!e.first || r.from < e.first.from)) e.first = r;
    if (!e.last || (r.from || 0) > (e.last.from || 0)) e.last = r;
    byOrg.set(k, e);
  });
  const longest = Array.from(byOrg.values()).sort((a, b2) => b2.n - a.n || (b2.last.from || 0) - (a.last.from || 0))[0];
  const avgClause = avg ? fill(F.avgClause, { avg }) : "";
  const trackBase = list.length <= 1
    ? (years ? fill(F.trackSingle, { years }) : "")
    : years ? fill(F.track, { years, roles: roles(list.length), avg: avgClause }) : fill(F.trackNoYears, { roles: roles(list.length), avg: avgClause });
  const trackBits = [trackBase];
  if (longest && longest.n >= 2 && longest.first && longest.last && longest.first.role && longest.last.role && longest.first.role !== longest.last.role) {
    const span = longest.last.from && longest.first.from ? Math.max(1, longest.last.from - longest.first.from) : longest.n;
    trackBits.push(fill(F.ladder, { from: longest.first.role, to: longest.last.role, n: span, org: longest.org || "the same house" }));
  } else if (list.length > 1 && nowRole && nowRole.role) {
    const earliest = list.reduce((m, r) => (!m || (r.from || 9999) < (m.from || 9999) ? r : m), null);
    if (earliest && earliest.role && earliest.role !== nowRole.role) {
      trackBits.push(earliest.role + " → " + nowRole.role + (earliest.org && nowRole.org && earliest.org !== nowRole.org ? ", " + cleanOrg(earliest.org) + " to " + org : "") + ".");
    }
  }

  // ACHIEVEMENTS — numbers lifted from the record and restated in our words. Never the
  // candidate's own bullet text.
  const ach = [];
  list.forEach((r) => {
    const sig = signalsFrom([r.role, r.org, (r.bullets || []).join(" ")].join(" "));
    if (!sig.length) return;
    ach.push({ org: cleanOrg(r.org) || "the current seat", title: r.role || "a senior seat", phrase: sig.map((s) => s.phrase).join(" and "), n: r.years || 0, now: !!r.now });
  });
  ach.sort((a, b2) => (b2.now ? 1 : 0) - (a.now ? 1 : 0) || b2.n - a.n);
  let achText = ach.slice(0, L.achievements).map((a) => fill(F.achievement, { org: a.org, title: a.title, what: a.phrase })).join(" ");
  if (!achText && c.raw_summary) {
    const sig = signalsFrom(c.raw_summary);
    if (sig.length) achText = fill(F.achievementFromSummary, { what: sig.map((s) => s.phrase).join(" and ") });
  }
  if (!achText) {
    const deep = list.slice().sort((a, b2) => (b2.years || 0) - (a.years || 0))[0];
    if (deep) achText = fill(F.achievementNoNumbers, { org: cleanOrg(deep.org) || "the longest seat", n: Math.max(1, Math.round(deep.years || 1)), title: deep.role || "a senior seat" });
  }

  // WHY THIS SEARCH — the brief's real subject against the record, then the two facts a client
  // asks about first: target-company history and location.
  const caps = capabilitiesOf(b);
  const hay = [c.headline, c.company, list.map((r) => r.role + " " + r.org).join(" "), (c.education || []).map((e) => e.school + " " + e.degree).join(" ")]
    .join(" ").toLowerCase();
  const norm = (t) => String(t || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const hayN = norm(hay);
  const matched = caps.filter((cap) => {
    const entry = S.capabilities.find((x) => x.en === cap);
    return (entry && entry.alts || [cap]).some((alt) => {
      const a = norm(alt);
      return a.length >= 4 && hayN.indexOf(a) > -1;
    });
  });
  const targets = (b && b.targets ? b.targets : []).filter(Boolean);
  const targetHit = targets.find((t) => hay.indexOf(String(t).toLowerCase().split(/[,(]/)[0].trim()) > -1);
  const subject = caps.length ? caps.slice(0, 2).join(" and ") : "senior leadership";
  const fitBits = [];
  fitBits.push(fill(F.fit, {
    mandate,
    need: subject,
    answer: matched.length
      ? fill(F.fitAnswer, { kw: matched.slice(0, 2).join(" and "), n: roles(list.length) })
      : "The record does not carry that thread yet, so this is a name to test rather than a name to trust."
  }));
  if (targetHit) fitBits.push(fill(F.fitTarget, { first: name, target: String(targetHit).split(/[,(]/)[0].trim() }));
  if (place) fitBits.push(fill(F.fitGeo, { loc: place }));

  // WATCH — what an interviewer should probe, from the same facts.
  const watch = [];
  const gap = caps.filter((cap) => matched.indexOf(cap) === -1).slice(0, 1);
  if (gap.length && caps.length) watch.push(fill(F.watchGap, { cap: gap[0] }));
  if (avg && Number(avg) < 1.8) watch.push(fill(F.watchTenure, { avg }));
  if (c.confirmed === false) watch.push(F.watchThin);
  if (!targetHit && targets.length) watch.push(F.watchNoTarget);

  // LEDE — the paragraph that opens the profile.
  const thread = matched.length ? fill(F.thread, { mandate, kw: matched.slice(0, 2).join(" and ") }) : "";
  const lede = fill(F.lede, {
    first: name,
    art: article(fn.noun),
    noun: fn.noun,
    now: nowPhrase,
    track: " " + trackBase,
    thread
  });

  // CARD — the single line on the shortlist card.
  const card = (years && list.length)
    ? fill(F.card, { noun: fn.noun, years, roles: roles(list.length), org: org || place || "between seats" })
    : fill(F.cardBare, { noun: fn.noun, org: org || place || "between seats" });

  return {
    version: S.version,
    subject,
    card: sentence(card),
    lede: sentence(trim(lede, L.lede)),
    blocks: [
      { k: "now", label: S.blockLabels.now, t: sentence(nowPhrase + (place ? ", " + place : "") + (years ? ", " + years + " years in the market" : "")) },
      { k: "track", label: S.blockLabels.track, t: sentence(trackBits.filter(Boolean).join(" ")) },
      { k: "achievements", label: S.blockLabels.achievements, t: achText ? sentence(achText) : "" },
      { k: "fit", label: S.blockLabels.fit, t: sentence(fitBits.join(" ")) },
      { k: "watch", label: S.blockLabels.watch, t: watch.length ? sentence(watch.join(" ")) : "Nothing on the record to flag. Standard reference-checks apply." }
    ].filter((x) => x.t && x.t.length > 12).slice(0, L.blocks),
    thread: matched.slice(0, 2).join(" and "),
    metered: ach.length,
    matched: matched
  };
}

// ── the profile, in the shape the house CV uses ───────────────────────────
// An LYC profile is a document, not five labels. Part 1 is two paragraphs: what the person
// runs now and what the record actually shows; then the exposure, languages and location that
// matter for this search. The parts come from the same facts as the introduction, written as
// paragraphs rather than notes, so the same record reads as a CV a client can act on.
function writeProfile(c, b, ctx) {
  const F = S.frames;
  const list = (c.experience || []).filter((r) => r && (r.role || r.org));
  const tenure = c.tenure || {};
  const years = c.years || null;
  const place = String(c.location || "").replace(/\s+/g, " ");
  const mandate = (ctx && ctx.mandate) || "this search";
  const nowRole = list.find((r) => r.now) || list[0] || null;
  const org = cleanOrg((nowRole && nowRole.org) || c.company || "");
  const avg = tenure.avg && list.length > 1 ? tenure.avg : null;
  const since = nowRole && nowRole.from ? String(Math.floor(nowRole.from)) : "";

  // The numbers the record carries, newest seat first. Nothing is invented to fill a gap.
  const ach = [];
  list.forEach((r) => {
    const sig = signalsFrom([r.role, r.org, (r.bullets || []).join(" ")].join(" "));
    if (!sig.length) return;
    ach.push({ org: cleanOrg(r.org) || "the current seat", title: r.role || "a senior seat", phrase: sig.map((s) => s.phrase).join(" and "), n: r.years || 0, now: !!r.now });
  });
  ach.sort((a, b2) => (b2.now ? 1 : 0) - (a.now ? 1 : 0) || b2.n - a.n);

  // PARAGRAPH 1 — the seat they hold, the length of the record, and the figures that exist.
  const p1 = [];
  if (nowRole && nowRole.role && org) p1.push(sentence(fill(F.nowCurrent, { title: nowRole.role, org }).replace(/^currently /i, "") + (since ? " since " + since : "")));
  else if (org) p1.push(sentence("In the current seat at " + org));
  const span = years
    ? years + " years in the market" + (list.length > 1 ? " across " + roles(list.length) : "")
    : list.length > 1 ? roles(list.length) + " on the record" : "";
  if (span) p1.push(sentence(span + (avg ? ", " + avg + " years in each seat on average" : "")));
  ach.slice(0, 2).forEach((a) => p1.push(sentence(fill(F.achievement, { org: a.org, title: a.title, what: a.phrase }))));
  if (p1.length === 1 && c.raw_summary) {
    const sig = signalsFrom(c.raw_summary);
    if (sig.length) p1.push(sentence(fill(F.achievementFromSummary, { what: sig.map((s) => s.phrase).join(" and ") })));
  }

  // PARAGRAPH 2 — the search's own subject, then languages, location and where the record stops.
  const caps = capabilitiesOf(b);
  const hay = [c.headline, c.company, list.map((r) => r.role + " " + r.org).join(" "), (c.education || []).map((e) => e.school + " " + e.degree).join(" ")].join(" ").toLowerCase();
  const norm = (t) => String(t || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const hayN = norm(hay);
  const matched = caps.filter((cap) => {
    const entry = S.capabilities.find((x) => x.en === cap);
    return ((entry && entry.alts) || [cap]).some((alt) => {
      const a = norm(alt);
      return a.length >= 4 && hayN.indexOf(a) > -1;
    });
  });
  const targets = (b && b.targets ? b.targets : []).filter(Boolean);
  const targetHit = targets.find((t) => hay.indexOf(String(t).toLowerCase().split(/[,(]/)[0].trim()) > -1);
  const subject = caps.length ? caps.slice(0, 2).join(" and ") : "senior leadership";

  const p2 = [];
  p2.push(fill(F.fit, {
    mandate,
    need: subject,
    answer: matched.length
      ? fill(F.fitAnswer, { kw: matched.slice(0, 2).join(" and "), n: roles(list.length) })
      : "The record does not carry that thread yet, so this is a name to test rather than a name to trust."
  }));
  if (targetHit) p2.push(fill(F.fitTarget, { first: first(c.name), target: String(targetHit).split(/[,(]/)[0].trim() }));
  const langs = (c.languages || []).filter(Boolean).slice(0, 4);
  if (langs.length) p2.push("Speaks " + langs.join(", ") + ".");
  if (place) p2.push(fill(F.fitGeo, { loc: place }));
  if (c.confirmed === false) p2.push("Draft: the career history is still being completed and confirmed with the candidate, so this profile is not yet ready for a client introduction.");
  else if (avg && Number(avg) < 1.8) p2.push("Seats have been held for " + avg + " years on average; the reason for moving is worth testing before an interview.");

  const profile = [sentence(p1.join(" ")), sentence(p2.join(" "))].filter((x) => x && x.length > 30);

  const tagline = [nowRole && nowRole.role, org, place, langs.slice(0, 2).join(" / ")]
    .filter(Boolean).join(" · ");

  return {
    version: S.version,
    tagline,
    subject,
    profile,
    stats: [
      { label: "In market", value: years ? years + " yrs" : "Not stated" },
      { label: "Roles on record", value: list.length ? String(list.length) : "Not stated" },
      { label: "Average tenure", value: avg ? avg + " yrs" : "Not stated" },
      { label: "Currently", value: org || "Not stated" }
    ],
    matched,
    hasEvidence: ach.length > 0 || (c.raw_summary ? signalsFrom(c.raw_summary).length > 0 : false),
    source: "Prepared by LYC Partners from " + (c.name || "the candidate") + "'s own record" +
      (c.confirmed === false ? ", pending interview notes" : " and interview notes where held") +
      ". Figures are self-reported and have not been independently audited. Contact details and compensation are withheld until introduction."
  };
}

module.exports = { writeIntro, writeProfile, settings: S };

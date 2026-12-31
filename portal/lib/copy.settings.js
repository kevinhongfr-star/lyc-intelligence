// House copy settings — the rules the portal writes candidate introductions by.
// Kevin, Dec 2026: an introduction is never a LinkedIn headline pasted into the card. It is
// written here, in the house voice, from the record we hold, and angled at the search the
// person is being put forward for. Everything in this file is a setting: change the words,
// not the code.

module.exports = {
  version: "lyc-intro-v1",

  voice: [
    "Plain, specific, in the third person. Short sentences.",
    "Say what the record shows. Never sell, never pad, never borrow the candidate's own adjectives.",
    "Every sentence must be checkable against the record: a title, an organisation, a date, a number.",
    "Never repeat the candidate's headline or summary. Rewrite it as an observation about the career."
  ],

  // Words that appear in nearly every LinkedIn profile and tell a client nothing. Stripped from
  // anything that reaches a page, and never used in generated copy.
  banned: [
    "passionate", "passionate about", "proven track record", "track record of success", "results-driven",
    "results oriented", "results-oriented", "seasoned", "dynamic", "self-starter", "thought leader",
    "visionary", "extensive experience", "hands-on", "team player", "detail-oriented", "goal-oriented",
    "objective driven", "highly motivated", "excellent communication skills", "strategic thinker",
    "proven ability", "wide range of", "responsible for", "duties included", "career objective"
  ],

  // What kind of leader this is, read off the job titles. Used for the opening noun.
  functions: [
    { k: "pl", re: /managing director|general manager|country manager|\bceo\b|chief executive|president|vice president|\bvp\b|head of country/i, noun: "business leader", verb: "ran" },
    { k: "ops", re: /operations|operational|plant|factory|manufactur|production|industrial|works manager|site manager/i, noun: "operations leader", verb: "ran" },
    { k: "com", re: /commercial|sales|business development|revenue|growth|account|channel|export/i, noun: "commercial leader", verb: "carried" },
    { k: "eng", re: /engineer|technical|r&d|research|innovation|product development|quality|design/i, noun: "technical leader", verb: "built" },
    { k: "fin", re: /finance|financial|\bcfo\b|controller|treasury|audit/i, noun: "finance leader", verb: "controlled" },
    { k: "sc", re: /supply chain|procurement|logistics|sourcing|planning|materials/i, noun: "supply-chain leader", verb: "ran" },
    { k: "prj", re: /project|programme|program management|\bepc\b/i, noun: "project leader", verb: "delivered" },
    { k: "hr", re: /human resources|\bhr\b|people|talent/i, noun: "people leader", verb: "built" },
    { k: "mkt", re: /marketing|brand|communications/i, noun: "marketing leader", verb: "built" }
  ],
  defaultFunction: { noun: "operator", verb: "ran" },

  // Scale and achievement signals. Each one lifts a number out of the record and restates it in
  // house words, so the sentence is ours even when the number is the candidate's.
  metrics: [
    { k: "revenue", rank: 1, nouns: /revenue|turnover|sales|top ?line|order intake/i, label: "revenue line" },
    { k: "profit", rank: 1.2, nouns: /ebitda|profit|margin|p&l|pnl|bottom ?line|net income/i, label: "P&L" },
    { k: "contract", rank: 2, nouns: /order book|backlog|contract value|contracts? worth|framework/i, label: "order book" },
    { k: "budget", rank: 2.2, nouns: /budget|capex|opex|cost base|spend|investment/i, label: "budget" }
  ],
  money: /(?:[€$£]\s?\d[\d.,]*\s?(?:bn|b|m|k|million|billion)?)|(?:(?:usd|eur|rmb|cny|sgd|hkd|myr|thb|vnd|idr)\s?\d[\d.,]*\s?(?:bn|b|m|k|million|billion)?)/i,
  people: [
    /(?:team|headcount|workforce|staff|employees|people|fte)\s?(?:of|:)?\s?(\d[\d,]{0,5})\s?\+?/i,
    /(\d[\d,]{0,5})\s?\+?\s?(?:staff|employees|people|fte|direct reports|reports)/i,
    /(?:led|leading|managing|ran)\s?(?:a\s?)?team\s?of\s?(\d[\d,]{0,5})/i
  ],
  sites: /(\d{1,3}|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)\s(plants?|sites?|factor(?:y|ies)|facilit(?:y|ies)|warehouses?|offices?|countries|markets|regions|distributors?)/gi,
  growth: /(?:grew|growth|growing|increased|increase|expanded|scaled|up)\D{0,30}?(\d{1,3}(?:\.\d)?)\s?%/i,
  share: /(\d{1,2}(?:\.\d)?)\s?%\s?(?:of\s?)?(?:the\s?)?(?:market\s?)?share/i,

  // The capability words a search can actually be described by. Only these are ever named as
  // "what the brief needs" — anything else is the brief's own jargon and stays out.
  capabilities: [
    { en: "rail", alts: ["rail", "railway", "ferroviar", "metro", "rolling stock", "track"] },
    { en: "fastening", alts: ["fastening", "fastener", "sleeper", "switch", "turnout"] },
    { en: "manufacturing", alts: ["manufactur", "fabricat", "fertigung", "usine", "planta"] },
    { en: "operations", alts: ["operations", "operaciones", "operativ", "betrieb", "production", "producci"] },
    { en: "plant management", alts: ["plant", "factory", "factor", "plant manager", "werk"] },
    { en: "supply chain", alts: ["supply chain", "logistic", "logístic", "supply", "planning", "planificaci"] },
    { en: "procurement", alts: ["procurement", "sourcing", "purchasing", "compras", "einkauf", "achats"] },
    { en: "quality", alts: ["quality", "calidad", "qualit", "iso 9001"] },
    { en: "safety", alts: ["safety", "hse", "ehs", "seguridad", "seguridad industrial", "sicherheit"] },
    { en: "engineering", alts: ["engineer", "ingenier", "technical", "técnic", "technisch", "design", "diseño"] },
    { en: "lean", alts: ["lean", "six sigma", "kaizen", "continuous improvement", "mejora continua"] },
    { en: "commercial", alts: ["commercial", "comercial", "ventas", "sales", "vertrieb", "business development"] },
    { en: "key accounts", alts: ["key account", "account management", "cuentas clave", "clientes"] },
    { en: "channel", alts: ["channel", "canal", "distributor", "distribuidor"] },
    { en: "export", alts: ["export", "exportaci", "export manager"] },
    { en: "growth", alts: ["growth", "crecimiento", "expansion", "expansión", "scale"] },
    { en: "turnaround", alts: ["turnaround", "restructuring", "reestructuraci", "turn-around"] },
    { en: "p&l", alts: ["p&l", "pnl", "profit and loss", "cuenta de resultados", "ebitda"] },
    { en: "finance", alts: ["financ", "financier", "finanzas", "treasury", "tesorer", "controlling", "controller"] },
    { en: "trade finance", alts: ["trade finance", "letters of credit", "carta de cr", "cartas de cr", "order-to-cash"] },
    { en: "cost", alts: ["cost", "costo", "kosten", "margin", "margen", "budget", "presupuesto", "capex"] },
    { en: "project", alts: ["project", "proyecto", "programme", "program management", "epc"] },
    { en: "installation", alts: ["installat", "instalaci", "commissioning", "puesta en marcha"] },
    { en: "service", alts: ["service", "servicio", "aftermarket", "mantenimiento", "maintenance"] },
    { en: "timber", alts: ["timber", "madera", "wood", "mader", "flooring", "panel", "tablero"] },
    { en: "construction", alts: ["construction", "construcci", "infrastructure", "infraestructura"] },
    { en: "mining", alts: ["mining", "miner", "energía", "energy"] },
    { en: "contract", alts: ["contract", "contrato", "tender", "licitaci", "pricing", "precio"] },
    { en: "people", alts: ["people", "team management", "gestión de equipos", "talento", "hr "] }
  ],

  // Sentence frames. {…} slots are filled from the record; nothing else is added.
  frames: {
    lede: "{first} is {art}{noun} — {now}.{track}{thread}",
    nowCurrent: "currently {title} at {org}",
    nowPast: "most recently {title} at {org}",
    nowAlone: "with {roles} roles on record",
    track: "{years} years in the market across {roles}{avg}.",
    trackNoYears: "{roles} on record{avg}."
    ,trackSingle: "One seat, held for {years} years."
    ,avgClause: ", {avg} years at each",
    thread: " The thread with {mandate} is {kw}.",
    threadNone: " The record does not yet line up with the brief on any single thread.",
    ladder: "{from} → {to} over {n} years at {org}.",
    achievement: "At {org}, as {title}: {what}.",
    achievementFromSummary: "His own profile cites {what}, with no seat attached to the number.",
    achievementNoNumbers: "No numbers are captured for the longest seat — {org}, {n} years as {title}.",
    fit: "What matters for {mandate} is {need}. {answer}",
    fitAnswer: "The record answers with {kw} across {n}.",
    fitTarget: "{first} has already worked inside {target}.",
    fitGeo: "Based in {loc}.",
    watchTenure: "Average tenure is {avg} years — ask why before an interview.",
    watchThin: "Career history is still being confirmed.",
    watchNoTarget: "No history inside the named target companies yet.",
    watchGap: "Nothing on the record speaks to {cap} yet — test it in the room.",
    card: "{noun}, {years} years, {roles} — {org}."
    ,cardBare: "{noun} — {org}."
  },

  blockOrder: ["now", "track", "achievements", "fit", "watch"],
  blockLabels: {
    now: "Where they sit now",
    track: "How the career runs",
    achievements: "What the record shows they carried",
    fit: "Why this search",
    watch: "What to test in the interview"
  },
  limits: { card: 165, lede: 420, block: 300, achievements: 3, blocks: 5 }
};

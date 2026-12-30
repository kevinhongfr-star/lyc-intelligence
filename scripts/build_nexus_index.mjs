/**
 * Builds the retrieval index that the NEXUS chat route serves from.
 *
 * Sources, in priority order:
 *   1. nexus-engine/system_prompts/*.md   - the prompt stack (identity, quality, turn engine)
 *   2. nexus-engine/reference/*.md        - voice corpus, onboarding, resume protocol, diagnostics
 *   3. nexus-engine/pattern_db/*          - the pattern library
 *   4. nexus-engine/conversation_scripts/*- the S01..S09 happy paths
 *   5. src/data/diagnostics/*.json        - the six instruments (titles and dimension definitions)
 *   6. content/library/**                 - optional: field notes, white papers, transcripts
 *
 * Output:
 *   nexus-engine/_build/index.mjs   - { docs, df, n }
 *   nexus-engine/_build/system.mjs  - the system prompt text, latest version found
 *
 * Run: node scripts/build_nexus_index.mjs
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, 'nexus-engine', '_build');
const CHUNK = 850;
const MIN_CHUNK = 120;

const files = [];
function walk(dir, filter, prefix) {
  if (!fs.existsSync(dir)) return;
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    const st = fs.statSync(full);
    if (st.isDirectory()) { walk(full, filter, prefix); continue; }
    if (filter(name)) files.push({ full, prefix, name });
  }
}

walk(path.join(ROOT, 'nexus-engine', 'system_prompts'), f => /\.md$|\.txt$/.test(f), 'prompt');
walk(path.join(ROOT, 'nexus-engine', 'reference'), f => /\.md$/.test(f), 'reference');
walk(path.join(ROOT, 'nexus-engine', 'pattern_db'), f => /\.md$|\.json$/.test(f), 'pattern');
walk(path.join(ROOT, 'nexus-engine', 'conversation_scripts'), f => /\.md$/.test(f), 'script');
walk(path.join(ROOT, 'content', 'library'), f => /\.md$|\.txt$/.test(f), 'library');

const titles = new Map();
const docs = [];

function addDoc(source, title, text, tag) {
  const clean = String(text).replace(/\r/g, '').trim();
  if (clean.length < MIN_CHUNK) return;
  const parts = [];
  let buf = '';
  for (const para of clean.split(/\n{2,}/)) {
    if ((buf + '\n\n' + para).length > CHUNK && buf.length) { parts.push(buf); buf = para; }
    else buf = buf ? buf + '\n\n' + para : para;
  }
  if (buf) parts.push(buf);
  parts.forEach((p, i) => {
    docs.push({
      id: tag + '-' + docs.length,
      src: source,
      title: title + (parts.length > 1 ? ' · part ' + (i + 1) : ''),
      text: p.trim(),
      tokens: tokenise(p),
    });
  });
}

const STOP = new Set('the a an and or of to in for on at by with is are was were be been being this that these those i you your my we our it its as from not no do does did what which who whom how why when where there their they he she them us can could should would will about into than then once if but so because just also more most other some such only own same very s t don now'.split(' '));

function tokenise(text) {
  const out = new Set();
  for (const w of String(text).toLowerCase().replace(/[^a-z0-9\s']/g, ' ').split(/\s+/)) {
    if (w.length > 3 && !STOP.has(w)) out.add(w);
  }
  return [...out];
}

function firstHeading(text, fallback) {
  const m = /^#\s+(.+)$/m.exec(text);
  if (m) return m[1].trim().slice(0, 120);
  const t = /^===?\s*(.+?)\s*===?$/m.exec(text);
  if (t) return t[1].trim().slice(0, 120);
  return fallback;
}

for (const f of files) {
  const raw = fs.readFileSync(f.full, 'utf8');
  const rel = path.relative(ROOT, f.full);
  if (f.name.endsWith('.json')) {
    try {
      const j = JSON.parse(raw);
      const arr = Array.isArray(j) ? j : (j.patterns || []);
      arr.forEach((p, i) => {
        const name = p.name || p.title || p.id || ('pattern ' + i);
        const body = [p.summary, p.description, p.definition, p.signals, p.why_it_matters]
          .flat().filter(Boolean).join('\n\n');
        addDoc(rel, String(name), body || JSON.stringify(p).slice(0, 1200), 'pattern');
        titles.set(String(name).toLowerCase(), String(name));
      });
    } catch (e) { /* ignore malformed json */ }
    continue;
  }
  addDoc(rel, firstHeading(raw, f.name), raw, f.prefix);
}

// diagnostics: name + subtitle + each dimension definition, as one doc per instrument
const diagDir = path.join(ROOT, 'src', 'data', 'diagnostics');
if (fs.existsSync(diagDir)) {
  for (const name of fs.readdirSync(diagDir).filter(n => n.endsWith('.json'))) {
    try {
      const j = JSON.parse(fs.readFileSync(path.join(diagDir, name), 'utf8'));
      const m = j.meta || {};
      let body = (m.title || name) + ' — ' + (m.subtitle || '') + '\n\n';
      body += (m.total_questions || '') + ' questions, ' + (m.total_dimensions || '') + ' dimensions.\n\n';
      for (const d of (j.dimensions || [])) {
        body += 'Dimension: ' + (d.name || d.key) + '. ' + (d.description || '') + '\n';
        if (d.low_label || d.high_label) body += 'Scale: ' + (d.low_label || '') + ' to ' + (d.high_label || '') + '\n';
        body += '\n';
      }
      addDoc('src/data/diagnostics/' + name, (m.title || name) + ' — ' + (m.subtitle || 'instrument'), body, 'diagnostic');
    } catch (e) { /* ignore */ }
  }
}

// document frequency for idf at query time
const df = {};
for (const d of docs) for (const t of d.tokens) df[t] = (df[t] || 0) + 1;

// the consolidated prompt stack lives at the engine root as nexus_llm_system_prompt_vX.Y.txt
const rootPrompts = fs.existsSync(path.join(ROOT, 'nexus-engine'))
  ? fs.readdirSync(path.join(ROOT, 'nexus-engine'))
      .filter(n => /^nexus_llm_system_prompt.*\.txt$/.test(n))
      .map(n => ({ f: { full: path.join(ROOT, 'nexus-engine', n), name: n }, v: (/(\d+\.\d+)/.exec(n) || [0, '0'])[1] }))
      .sort((a, b) => parseFloat(b.v) - parseFloat(a.v))
  : [];

const promptFiles = rootPrompts.length ? rootPrompts
  : files.filter(f => f.prefix === 'prompt' && /\.txt$/.test(f.name))
  .map(f => ({ f, v: (/(\d+\.\d+)/.exec(f.name) || [0, '0'])[1] }))
  .sort((a, b) => parseFloat(b.v) - parseFloat(a.v));
let system = '';
if (promptFiles.length) system = fs.readFileSync(promptFiles[0].f.full, 'utf8');
else {
  const md = files.filter(f => f.prefix === 'prompt').map(f => fs.readFileSync(f.full, 'utf8'));
  system = md.join('\n\n');
}

// a prompt small enough to send on every call: identity, positioning, voice, rules
function coreOf(full) {
  const sections = full.split(/\n##\s+/);
  const keep = [];
  const wanted = /IDENTITY|POSITIONING|VOICE|FRAMING|MODE-LABEL|SCOPE TEST|RULE|NON-NEGOTIABLE|HARD/i;
  for (const sec of sections) {
    const head = sec.slice(0, 60);
    if (wanted.test(head)) keep.push(sec);
    if (keep.join('\n').length > 13000) break;
  }
  let out = keep.join('\n\n');
  if (out.length < 2000) out = full.slice(0, 12000);
  if (out.length > 15000) out = out.slice(0, 15000);
  return out;
}
const CORE = coreOf(system);

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.writeFileSync(path.join(OUT_DIR, 'index.mjs'),
  'export const INDEX = ' + JSON.stringify({ docs, df, n: docs.length }) + ';\n');
fs.writeFileSync(path.join(OUT_DIR, 'system.mjs'),
  'export const SYSTEM = ' + JSON.stringify(system) + ';\n' +
  'export const CORE = ' + JSON.stringify(CORE) + ';\n');
// Browser bundle: same chunks, trimmed, so retrieval also runs client-side
// when a member brings their own model.
const KB = docs.map(d => [d.title, d.src, d.text.slice(0, 520)]);
fs.writeFileSync(path.join(OUT_DIR, 'kb.mjs'),
  'export const KB = ' + JSON.stringify(KB) + ';\n' +
  'export const DF = ' + JSON.stringify(df) + ';\n' +
  'export const N = ' + docs.length + ';\n');

const bySource = {};
for (const d of docs) bySource[d.src] = (bySource[d.src] || 0) + 1;
console.log('chunks:', docs.length, '| files:', files.length, '| system chars:', system.length);
console.log('source:', promptFiles.length ? path.relative(ROOT, promptFiles[0].f.full) : '(md fallback)');
console.log('core chars:', CORE.length);
for (const k of Object.keys(bySource).sort()) console.log('  ', bySource[k], k);

// /api/advisory/points — the ledger behind the committee.
// Advisors earn by being chosen, by advising, by a mentee hitting a milestone,
// and by staying. Reading is open to anyone signed in; writing needs the chair.

import { read, sb, writeNote, body, noStore, clean, POINTS, advisorId } from './_lib.js';

function tally(rows) {
  const out = {};
  rows.forEach((r) => {
    let c = {};
    try { c = JSON.parse(r.content) || {}; } catch { c = {}; }
    const ep = String(c.advisor || '');
    if (!ep) return;
    const t = out[ep] || (out[ep] = { ep, points: 0, seat: 0, advice: 0, milestone: 0, tenure: 0, last: null });
    const d = Number(c.delta) || 0;
    t.points += d;
    if (c.kind === 'seat') t.seat += d;
    else if (c.kind === 'advice') t.advice += d;
    else if (c.kind === 'milestone') t.milestone += d;
    else t.tenure += d;
    if (!t.last || c.at > t.last) t.last = c.at || null;
  });
  return Object.values(out).sort((a, b) => b.points - a.points);
}

export default async function handler(req, res) {
  noStore(res);

  if (req.method === 'GET') {
    const { ok, data } = await sb('notes?entity_type=eq.gea_point&select=content&order=created_at.desc&limit=800');
    const rows = ok && Array.isArray(data) ? data : [];
    res.status(200).json({ ok: true, table: tally(rows), weights: POINTS });
    return;
  }

  if (req.method !== 'POST') { res.status(405).json({ ok: false, error: 'GET or POST' }); return; }

  const s = read(req);
  if (!s) { res.status(401).json({ ok: false, error: 'sign in first' }); return; }

  const b = body(req);
  const self = s.role === 'advisor' && s.ep;
  // an advisor may only write to their own ledger, and only for what they gave
  const ep = self ? String(s.ep) : clean(b.advisor, 6).replace(/[^0-9]/g, '');
  let kind = ['seat', 'advice', 'milestone', 'tenure6', 'renew'].includes(b.kind) ? b.kind : 'advice';
  if (self && kind !== 'advice' && kind !== 'milestone') kind = 'advice';
  if (!ep) { res.status(400).json({ ok: false, error: 'which advisor' }); return; }

  const note = clean(b.note, 240);
  if (self && note.length < 4) {
    res.status(400).json({ ok: false, error: 'One line on what you actually gave, so the ledger means something.' });
    return;
  }

  const delta = POINTS[kind] || 0;
  await writeNote('gea_point', advisorId(ep), 'GEA ledger', {
    advisor: ep, kind, delta,
    by: self ? 'advisor' : 'chair',
    chair: self ? null : s.n,
    note,
    at: new Date().toISOString(),
  }, { kind, advisor: ep, by: self ? 'advisor' : 'chair' });

  res.status(200).json({ ok: true, advisor: ep, kind, delta, by: self ? 'advisor' : 'chair' });
}

// /api/advisory/board — the leader's committee, stored rather than guessed.
// One row per change, so the history of who sat when is auditable.

import {
  read, readNote, writeNote, body, noStore, clean, POINTS, advisorId, uuid5,
} from './_lib.js';

const EMPTY = { seats: [], cadence: 'Quarterly', renewal: '6 months', anonLeader: false, anonAdvisors: true, checkpoints: [], updated: null };

const CADENCE = ['Monthly', 'Quarterly', 'Every 6 months'];
const RENEWAL = ['3 months', '6 months', '9 months', '12 months'];

export default async function handler(req, res) {
  noStore(res);

  const s = read(req);
  if (!s) { res.status(401).json({ ok: false, error: 'sign in first' }); return; }

  if (req.method === 'GET') {
    const board = (await readNote('gea_board', s.m)) || EMPTY;
    res.status(200).json({ ok: true, signedIn: true, name: s.n, role: s.role, board, points: POINTS });
    return;
  }

  if (req.method !== 'POST') { res.status(405).json({ ok: false, error: 'GET or POST' }); return; }

  const b = body(req);
  const current = (await readNote('gea_board', s.m)) || EMPTY;

  const next = { ...current };

  if (Array.isArray(b.seats)) {
    next.seats = b.seats
      .map((x) => String(x).replace(/[^0-9]/g, ''))
      .filter(Boolean)
      .filter((v, i, a) => a.indexOf(v) === i)
      .slice(0, 5);
  }
  if (typeof b.cadence === 'string' && CADENCE.includes(b.cadence)) next.cadence = b.cadence;
  if (typeof b.renewal === 'string' && RENEWAL.includes(b.renewal)) next.renewal = b.renewal;
  if (typeof b.anonLeader === 'boolean') next.anonLeader = b.anonLeader;
  if (typeof b.anonAdvisors === 'boolean') next.anonAdvisors = b.anonAdvisors;
  // six checkpoints on the term, each recorded by the leader, none inferred
  if (Array.isArray(b.checkpoints)) {
    const BANDS = ['3 months', '6 months', '9 months', '12 months', '2 years', '5 years'];
    const STATES = ['none', 'off', 'on', 'met'];
    const seen = {};
    next.checkpoints = b.checkpoints
      .filter((c) => c && BANDS.includes(c.band) && STATES.includes(c.state) && !seen[c.band])
      .map((c) => {
        seen[c.band] = true;
        return { band: c.band, state: c.state, note: clean(c.note, 200), at: new Date().toISOString() };
      })
      .sort((x, y) => BANDS.indexOf(x.band) - BANDS.indexOf(y.band));
  }
  // the sitting: a date, an agenda, one line on what was decided, then the points
  if (b.sitting && typeof b.sitting === 'object') {
    const st = b.sitting;
    next.sitting = {
      date: /^\d{4}-\d{2}-\d{2}$/.test(String(st.date || '')) ? String(st.date) : null,
      agenda: Array.isArray(st.agenda) ? st.agenda.map((x) => clean(x, 160)).slice(0, 6) : [],
      note: clean(st.note, 800),
      opened: (current.sitting && current.sitting.opened) || new Date().toISOString(),
      closedAt: null,
    };
  }

  const awards = [];
  if (b.closeSitting) {
    const st = next.sitting || { date: null, agenda: [], note: '' };
    const when = st.date || new Date().toISOString().slice(0, 10);
    for (const ep of next.seats) {
      await writeNote('gea_point', advisorId(ep), 'GEA ledger', {
        advisor: ep, kind: 'advice', delta: POINTS.advice, by: 'chair', chair: s.n,
        note: 'Sitting of ' + when + (st.note ? ' — ' + st.note.slice(0, 120) : ''),
        at: new Date().toISOString(),
      }, { kind: 'advice', advisor: ep, by: 'chair' });
      awards.push({ ep, kind: 'advice', delta: POINTS.advice });
    }
    next.history = [{ date: when, agenda: st.agenda, note: st.note, awards: awards.length, closedAt: new Date().toISOString() }]
      .concat(Array.isArray(current.history) ? current.history : []).slice(0, 6);
    next.sitting = { date: null, agenda: [], note: '', opened: null, closedAt: new Date().toISOString() };
  }

  next.updated = new Date().toISOString();

  await writeNote('gea_board', s.m, s.n, next, { cadence: next.cadence, renewal: next.renewal, seats: next.seats.length });

  // a seat is earned, not assigned: award points to the advisor who took one
  const added = next.seats.filter((ep) => !current.seats.includes(ep));
  const awarded = [];
  for (const ep of added) {
    const aid = advisorId(ep);
    await writeNote('gea_point', aid, 'GEA ledger', {
      advisor: ep, kind: 'seat', delta: POINTS.seat, chair: s.n, at: new Date().toISOString(),
    }, { kind: 'seat', advisor: ep });
    awarded.push({ ep, delta: POINTS.seat });
  }

  res.status(200).json({ ok: true, board: next, awarded: awarded.concat(awards), points: POINTS });
}

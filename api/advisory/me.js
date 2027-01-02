// /api/advisory/me — the advisor's own side of the door.
// Which chairs have me seated, what I have earned, and what the network is asking.

import { read, sb, noStore } from './_lib.js';

function parse(s) { try { return JSON.parse(s) || {}; } catch { return {}; } }

export default async function handler(req, res) {
  noStore(res);
  if (req.method !== 'GET') { res.status(405).json({ ok: false, error: 'GET only' }); return; }

  const s = read(req);
  if (!s) { res.status(401).json({ ok: false, error: 'sign in first' }); return; }

  const ep = String(s.ep || '');
  if (!ep) { res.status(200).json({ ok: true, role: s.role, name: s.n, chairs: [], ledger: null, requests: [] }); return; }

  const boards = await sb('notes?entity_type=eq.gea_board&select=content,author_name,created_at&order=created_at.desc&limit=400');
  const rows = boards.ok && Array.isArray(boards.data) ? boards.data : [];

  // newest board per chair wins
  const latest = {};
  rows.forEach((r) => {
    const c = parse(r.content);
    const key = r.author_name || 'chair';
    if (!latest[key] || (c.updated && c.updated > (latest[key].updated || ''))) {
      latest[key] = { ...c, chair: key };
    }
  });

  const chairs = Object.values(latest)
    .filter((c) => Array.isArray(c.seats) && c.seats.map(String).includes(ep))
    .map((c) => ({
      chair: c.chair,
      cadence: c.cadence || 'Quarterly',
      renewal: c.renewal || '6 months',
      seat_no: c.seats.map(String).indexOf(ep) + 1,
      since: c.updated || null,
      named: c.anonAdvisors === false,
    }));

  let ledger = { points: 0, seat: 0, advice: 0, milestone: 0, tenure: 0, entries: 0, last: null };
  const pts = await sb('notes?entity_type=eq.gea_point&select=content&order=created_at.desc&limit=800');
  if (pts.ok && Array.isArray(pts.data)) {
    pts.data.forEach((r) => {
      const c = parse(r.content);
      if (String(c.advisor) !== ep) return;
      const d = Number(c.delta) || 0;
      ledger.points += d; ledger.entries += 1;
      if (c.kind === 'seat') ledger.seat += d;
      else if (c.kind === 'advice') ledger.advice += d;
      else if (c.kind === 'milestone') ledger.milestone += d;
      else ledger.tenure += d;
      if (!ledger.last || c.at > ledger.last) ledger.last = c.at || null;
    });
  }

  // what the network is asking for — open forum requests, no names
  const forum = await sb('notes?entity_type=eq.advisory_forum&select=content,created_at&order=created_at.desc&limit=6');
  const requests = (forum.ok && Array.isArray(forum.data) ? forum.data : []).map((r) => {
    const c = parse(r.content);
    return { topic: String(c.topic || c.content || 'A request from the network').slice(0, 160), at: r.created_at };
  });

  res.status(200).json({ ok: true, role: s.role, name: s.n, ep: Number(ep), chairs, ledger, requests });
}

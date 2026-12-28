// /api/tea/advisors and /api/tea/apply used to be two separate functions. The
// Hobby plan caps a deployment at 12 of them, so both handlers now live under
// api/_lib/tea/ (never deployed as functions) and this file dispatches to them.
// The public URLs are unchanged: /api/tea/advisors, /api/tea/apply.
import advisors from '../_lib/tea/advisors.js';
import apply from '../_lib/tea/apply.js';

const handlers = { advisors, apply };

export default async function handler(req, res) {
  const action = String((req.query && req.query.action) || '');
  const fn = handlers[action];
  if (!fn) {
    res.status(404).json({ ok: false, error: 'unknown tea action' });
    return;
  }
  return fn(req, res);
}
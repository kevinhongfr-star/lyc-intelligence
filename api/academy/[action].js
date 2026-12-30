// One entry point for the three academy actions. Vercel's Hobby plan allows 12
// serverless functions per deployment; /api/academy-login, -logout and -register
// used to count as three. They now share this router and keep their own handlers
// under api/_lib/academy/ (underscore folders are never deployed as functions).
// URLs: /api/academy/login, /api/academy/logout, /api/academy/register, /api/academy/seats.
import login from '../_lib/academy/login.js';
import logout from '../_lib/academy/logout.js';
import register from '../_lib/academy/register.js';
import seats from '../_lib/academy/seats.js';

const handlers = { login, logout, register, seats };

export default async function handler(req, res) {
  const action = String((req.query && req.query.action) || '');
  const fn = handlers[action];
  if (!fn) {
    res.status(404).json({ error: 'unknown academy action' });
    return;
  }
  return fn(req, res);
}
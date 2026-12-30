const { clearCookie, json } = require("../lib/portal");

module.exports = async (req, res) => {
  res.setHeader("Set-Cookie", clearCookie);
  return json(res, 200, { ok: true });
};

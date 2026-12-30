const { clients, readSession, json } = require("../lib/portal");

module.exports = async (req, res) => {
  const s = readSession(req);
  if (!s) return json(res, 401, { error: "not signed in" });
  const cl = (s.role === "admin" || s.role === "partner")
    ? clients().map((c) => ({ id: c.id, name: c.name }))
    : clients().filter((c) => c.id === s.client).map((c) => ({ id: c.id, name: c.name }));
  return json(res, 200, {
    me: { role: s.role, client_id: s.client || null, client_name: s.name || "" },
    clients: cl
  });
};

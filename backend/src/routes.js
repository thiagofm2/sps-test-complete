const { Router } = require("express");
const db = require("./database");
const { sign, verify } = require("./middleware/auth");

const routes = Router();

routes.get("/", (req, res) => {
  res.json({ message: "API de usuários. Use POST /auth/login para obter o token." });
});

routes.post("/auth/login", (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) {
    return res.status(400).json({ error: "Email e senha são obrigatórios" });
  }
  const user = db.findByEmail(email);
  if (!user || user.password !== password) {
    return res.status(401).json({ error: "Credenciais inválidas" });
  }
  const token = sign({ id: user.id, email: user.email, type: user.type });
  return res.json({ token, user: db.toPublic(user) });
});

routes.use(verify);

routes.get("/users", (req, res) => {
  const list = db.findAll().map(db.toPublic);
  return res.json(list);
});

routes.post("/users", (req, res) => {
  const { email, name, type, password } = req.body || {};
  if (!email || !name || !type || !password) {
    return res
      .status(400)
      .json({ error: "Campos obrigatórios: email, nome, type, password" });
  }
  if (db.findByEmail(email)) {
    return res.status(409).json({ error: "E-mail já cadastrado" });
  }
  const user = db.create({ email, name, type, password });
  return res.status(201).json(db.toPublic(user));
});

routes.get("/users/:id", (req, res) => {
  const user = db.findById(req.params.id);
  if (!user) return res.status(404).json({ error: "Usuário não encontrado" });
  return res.json(db.toPublic(user));
});

routes.put("/users/:id", (req, res) => {
  const { email, name, type, password } = req.body || {};
  const user = db.findById(req.params.id);
  if (!user) return res.status(404).json({ error: "Usuário não encontrado" });
  if (email !== undefined) {
    const existing = db.findByEmail(email);
    if (existing && existing.id !== user.id) {
      return res.status(409).json({ error: "E-mail já cadastrado" });
    }
  }
  const data = {};
  if (email !== undefined) data.email = email;
  if (name !== undefined) data.name = name;
  if (type !== undefined) data.type = type;
  if (password !== undefined) data.password = password;
  const updated = db.update(req.params.id, data);
  return res.json(db.toPublic(updated));
});

// Excluir usuário
routes.delete("/users/:id", (req, res) => {
  const user = db.findById(req.params.id);
  if (!user) return res.status(404).json({ error: "Usuário não encontrado" });
  db.remove(req.params.id);
  return res.status(204).send();
});

module.exports = routes;

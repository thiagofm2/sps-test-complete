const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET || "sps-secret-key";

function sign(payload) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: "24h" });
}

function verify(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Token não informado" });
  }
  const token = authHeader.slice(7);
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ error: "Token inválido ou expirado" });
  }
}

module.exports = { sign, verify, JWT_SECRET };

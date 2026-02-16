import React, { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import DashboardLayout from "../components/DashboardLayout";
import * as UserService from "../services/UserService";

const TYPES = ["admin", "user"];

export default function UserForm() {
  const { userId } = useParams();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [type, setType] = useState("user");
  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    UserService.get(userId)
      .then((user) => {
        setEmail(user.email);
        setName(user.name);
        setType(user.type || "user");
        setLoading(false);
      })
      .catch((err) => {
        setError(err.response?.status === 404 ? "Usuário não encontrado." : "Erro ao carregar.");
        setLoading(false);
      });
  }, [userId]);

  function handleSubmit(e) {
    e.preventDefault();
    setError("");
    if (password && !passwordConfirm) {
      setError("Confirme a nova senha.");
      return;
    }
    if (password && password !== passwordConfirm) {
      setError("As senhas não coincidem.");
      return;
    }
    setSaving(true);
    const payload = { email, name, type };
    if (password) payload.password = password;

    UserService.update(userId, payload)
      .then(() => navigate("/users"))
      .catch((err) => {
        setError(err.response?.data?.error || "Erro ao salvar.");
        setSaving(false);
      });
  }

  if (loading) {
    return (
      <DashboardLayout title="Editar usuário">
        <p>Carregando…</p>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout title="Editar usuário">
      <div className="form-card userform-card">
        <form onSubmit={handleSubmit}>
          {error && <div className="form-error" role="alert">{error}</div>}
          <label>
            Nome
            <input
              type="text"
              className="input-focus-sps"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              disabled={saving}
            />
          </label>
          <label>
            E-mail
            <input
              type="email"
              className="input-focus-sps"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={saving}
            />
          </label>
          <label>
            Tipo
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              disabled={saving}
              className="input-focus-sps"
            >
              {TYPES.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </label>
          <label>
            Nova senha (deixe em branco para não alterar)
            <input
              type="password"
              className="input-focus-sps"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="new-password"
              disabled={saving}
            />
          </label>
          <label>
            Confirmar nova senha
            <input
              type="password"
              className="input-focus-sps"
              value={passwordConfirm}
              onChange={(e) => setPasswordConfirm(e.target.value)}
              autoComplete="new-password"
              disabled={saving}
            />
          </label>
          <div className="form-actions">
            <Link to="/users" className="modal-btn-cancel form-btn-cancel">Cancelar</Link>
            <button type="submit" className="btn-sps" disabled={saving}>
              {saving ? "Salvando…" : "Salvar"}
            </button>
          </div>
        </form>
      </div>
      <style>{formStyles}</style>
    </DashboardLayout>
  );
}

const formStyles = `
  .userform-card { max-width: 440px; }
  .userform-card label { display: block; margin-bottom: 1rem; font-weight: 500; color: #333; }
  .userform-card input, .userform-card select {
    display: block; width: 100%; margin-top: 0.35rem; padding: 0.5rem 0.75rem;
    border: 1px solid #ddd; border-radius: 6px; box-sizing: border-box; font-size: 1rem;
  }
  .form-error {
    background: #fff2f0; color: #cf1322; padding: 0.5rem 0.75rem; border-radius: 6px; margin-bottom: 1rem; font-size: 0.9rem;
  }
  .form-actions { display: flex; gap: 0.75rem; align-items: center; margin-top: 1.25rem; }
  .form-actions button { padding: 0.5rem 1rem; }
  .form-btn-cancel {
    padding: 0.5rem 1rem; background: transparent; border: 1px solid #ddd; border-radius: 6px;
    color: #555; text-decoration: none; font-size: 0.95rem;
  }
  .form-btn-cancel:hover { background: #f5f5f5; border-color: #ccc; }
`;

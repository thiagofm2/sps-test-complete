import React, { useState, useEffect } from "react";
import * as UserService from "../services/UserService";

const TYPES = ["admin", "user"];

export default function UserCreateModal({ onClose, onSuccess }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [type, setType] = useState("user");
  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  function handleSubmit(e) {
    e.preventDefault();
    setError("");
    if (password !== passwordConfirm) {
      setError("As senhas não coincidem.");
      return;
    }
    if (!password || password.length < 1) {
      setError("Senha é obrigatória.");
      return;
    }
    setSaving(true);
    UserService.create({ email, name, type, password })
      .then((user) => {
        onSuccess?.(user);
        onClose();
      })
      .catch((err) => {
        setError(err.response?.data?.error || "Erro ao cadastrar.");
        setSaving(false);
      });
  }

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 id="modal-title">Novo usuário</h2>
          <button type="button" className="modal-close" onClick={onClose} aria-label="Fechar">
            ×
          </button>
        </div>
        <form onSubmit={handleSubmit} className="modal-form">
          {error && <div className="modal-error" role="alert">{error}</div>}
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
            Senha
            <input
              type="password"
              className="input-focus-sps"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="new-password"
              disabled={saving}
            />
          </label>
          <label>
            Confirmar senha
            <input
              type="password"
              className="input-focus-sps"
              value={passwordConfirm}
              onChange={(e) => setPasswordConfirm(e.target.value)}
              required
              autoComplete="new-password"
              disabled={saving}
            />
          </label>
          <div className="modal-actions">
            <button type="button" className="modal-btn-cancel" onClick={onClose} disabled={saving}>
              Cancelar
            </button>
            <button type="submit" className="btn-sps" disabled={saving}>
              {saving ? "Salvando…" : "Cadastrar"}
            </button>
          </div>
        </form>
      </div>
      <style>{modalStyles}</style>
    </div>
  );
}

const modalStyles = `
  .modal-overlay {
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.4);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
    padding: 1rem;
    animation: modalFadeIn 0.2s ease;
  }
  @keyframes modalFadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }
  .modal-card {
    background: #fff;
    border-radius: 12px;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15);
    width: 100%;
    max-width: 420px;
    max-height: 90vh;
    overflow-y: auto;
    animation: modalSlideIn 0.25s ease;
  }
  @keyframes modalSlideIn {
    from { opacity: 0; transform: translateY(-12px); }
    to { opacity: 1; transform: translateY(0); }
  }
  .modal-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 1.25rem 1.5rem;
    border-bottom: 1px solid #eee;
  }
  .modal-header h2 {
    margin: 0;
    font-size: 1.25rem;
    color: var(--sps-primary);
  }
  .modal-close {
    width: 32px;
    height: 32px;
    border: none;
    background: transparent;
    font-size: 1.5rem;
    line-height: 1;
    color: #666;
    cursor: pointer;
    border-radius: 6px;
    padding: 0;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .modal-close:hover {
    background: var(--sps-accent-soft);
    color: var(--sps-primary);
  }
  .modal-form {
    padding: 1.5rem;
  }
  .modal-form label {
    display: block;
    margin-bottom: 1rem;
    font-weight: 500;
    font-size: 0.9rem;
    color: #333;
  }
  .modal-form input,
  .modal-form select {
    display: block;
    width: 100%;
    margin-top: 0.35rem;
    padding: 0.5rem 0.75rem;
    border: 1px solid #ddd;
    border-radius: 6px;
    font-size: 1rem;
    box-sizing: border-box;
  }
  .modal-error {
    background: #fff2f0;
    color: #cf1322;
    padding: 0.5rem 0.75rem;
    border-radius: 6px;
    margin-bottom: 1rem;
    font-size: 0.9rem;
  }
  .modal-actions {
    display: flex;
    gap: 0.75rem;
    justify-content: flex-end;
    margin-top: 1.25rem;
    padding-top: 1rem;
    border-top: 1px solid #eee;
  }
  .modal-btn-cancel {
    padding: 0.5rem 1rem;
    background: transparent;
    border: 1px solid #ddd;
    border-radius: 6px;
    color: #555;
    font-size: 0.95rem;
    cursor: pointer;
  }
  .modal-btn-cancel:hover:not(:disabled) {
    background: #f5f5f5;
    border-color: #ccc;
  }
`;

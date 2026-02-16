import React, { useState } from "react";
import { useNavigate, useLocation, Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { login as apiLogin } from "../services/authService";

const logoUrl = process.env.PUBLIC_URL + "/spsLogo.png";

export default function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/users";

  if (isAuthenticated) {
    return <Navigate to={from} replace />;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { token, user } = await apiLogin(email, password);
      login(token, user);
      navigate(from, { replace: true });
    } catch (err) {
      setError(
        err.response?.data?.error || "Falha ao entrar. Verifique os dados."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="signin-page">
      <div className="signin-card">
        <div className="signin-logo">
          <img src={logoUrl} alt="SPS" />
        </div>
        <h1 className="signin-title">Entrar</h1>
        <form onSubmit={handleSubmit}>
          {error && <div className="signin-error" role="alert">{error}</div>}
          <label>
            E-mail
            <input
              type="email"
              className="input-focus-sps"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
              disabled={loading}
            />
          </label>
          <label>
            Senha
            <input
              type="password"
              className="input-focus-sps"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
              disabled={loading}
            />
          </label>
          <button type="submit" className="signin-btn btn-sps" disabled={loading}>
            {loading ? "Entrando…" : "Entrar"}
          </button>
        </form>
      </div>
      <style>{signinStyles}</style>
    </div>
  );
}

const signinStyles = `
  .signin-page {
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    background: linear-gradient(160deg, var(--sps-primary-light) 0%, #f0f0f5 100%);
    padding: 1rem;
  }
  .signin-card {
    background: #fff;
    padding: 2.25rem;
    border-radius: 12px;
    box-shadow: 0 4px 20px rgba(12, 0, 104, 0.1);
    width: 100%;
    max-width: 380px;
    border: 1px solid rgba(12, 0, 104, 0.06);
  }
  .signin-logo {
    text-align: center;
    margin-bottom: 1.25rem;
    background-color: #0C0068;
    padding: 10px 0px;
    border-radius: 12px;
  }
  .signin-logo img {
    height: 48px;
    width: auto;
    display: inline-block;
  }
  .signin-title {
    margin: 0 0 0.45rem 0;
    font-size: 1.5rem;
    color: var(--sps-primary);
  }
  .signin-hint {
    margin: 0 0 1.5rem 0;
    font-size: 0.85rem;
    color: #666;
  }
  .signin-card label {
    display: block;
    margin-bottom: 1rem;
    font-weight: 500;
    font-size: 0.9rem;
    color: #333;
  }
  .signin-card input {
    display: block;
    width: 100%;
    margin-top: 0.35rem;
    padding: 0.6rem 0.75rem;
    border: 1px solid #ddd;
    border-radius: 6px;
    font-size: 1rem;
    box-sizing: border-box;
  }
  .signin-card button {
    width: 100%;
    padding: 0.65rem 1rem;
    margin-top: 0.5rem;
    font-size: 1rem;
    border-radius: 6px;
  }
  .signin-error {
    background: #fff2f0;
    color: #cf1322;
    padding: 0.5rem 0.75rem;
    border-radius: 6px;
    margin-bottom: 1rem;
    font-size: 0.9rem;
  }
`;

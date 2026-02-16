import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import DashboardLayout from "../components/DashboardLayout";

export default function Home() {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return (
      <div className="app-page home-public">
        <div className="home-public-card">
          <h1>SPS</h1>
          <p>Você precisa entrar para acessar a lista de usuários.</p>
          <Link to="/signin" className="btn-sps home-btn-signin">Entrar</Link>
        </div>
        <style>{publicStyles}</style>
      </div>
    );
  }

  return (
    <DashboardLayout title="Início">
      <div className="home-welcome-card">
        <p className="home-welcome-text">
          Bem-vindo. Use o menu acima para acessar <strong>Usuários</strong> e gerenciar o cadastro.
        </p>
        <Link to="/users" className="btn-sps home-btn-users">Ver usuários</Link>
      </div>
      <style>{welcomeStyles}</style>
    </DashboardLayout>
  );
}

const publicStyles = `
  .home-public {
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    background: linear-gradient(160deg, var(--sps-primary-light) 0%, #f0f0f5 100%);
  }
  .home-public-card {
    background: #fff;
    padding: 2rem;
    border-radius: 12px;
    box-shadow: 0 4px 20px rgba(12, 0, 104, 0.1);
    text-align: center;
    max-width: 360px;
  }
  .home-public-card h1 { color: var(--sps-primary); margin: 0 0 0.5rem 0; }
  .home-public-card p { color: #555; margin: 0 0 1.5rem 0; }
  .home-btn-signin { display: inline-block; padding: 0.6rem 1.25rem; text-decoration: none; }
  .home-btn-signin:hover { color: #fff; }
`;

const welcomeStyles = `
  .home-welcome-card {
    background: #fff;
    padding: 1.5rem;
    border-radius: 8px;
    box-shadow: 0 1px 3px rgba(0,0,0,0.06);
    border-left: 4px solid var(--sps-primary);
  }
  .home-welcome-text { margin: 0 0 1rem 0; color: #333; line-height: 1.5; }
  .home-btn-users { display: inline-block; text-decoration: none; }
  .home-btn-users:hover { color: #fff; }
`;

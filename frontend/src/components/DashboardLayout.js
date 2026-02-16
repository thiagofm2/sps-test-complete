import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const logoUrl = process.env.PUBLIC_URL + "/spsLogo.png";

export default function DashboardLayout({ children, title }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/signin");
  }

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <Link to="/" className="dashboard-logo">
          <img src={logoUrl} alt="SPS" className="dashboard-logo-img" />
        </Link>
        <nav className="dashboard-nav">
          <Link to="/" className="dashboard-nav-link">Início</Link>
          <Link to="/users" className="dashboard-nav-link">Usuários</Link>
        </nav>
        <div className="dashboard-user">
          <span className="dashboard-user-email">{user?.email}</span>
          <button type="button" onClick={handleLogout} className="dashboard-btn-logout">
            Sair
          </button>
        </div>
      </header>
      <main className="dashboard-main">
        {title && <h1 className="dashboard-title">{title}</h1>}
        {children}
      </main>
      <style>{dashboardStyles}</style>
    </div>
  );
}

const dashboardStyles = `
  .dashboard { min-height: 100vh; background: #f8f9fa; }
  .dashboard-header {
    display: flex;
    align-items: center;
    gap: 2rem;
    padding: 0.75rem 1.5rem;
    background: #fff;
    box-shadow: 0 1px 3px rgba(0,0,0,0.06);
    position: sticky;
    top: 0;
    z-index: 10;
  }
  .dashboard-logo { display: flex; align-items: center; }
  .dashboard-logo-img { height: 36px; width: auto; display: block; }
  .dashboard-nav { display: flex; gap: 0.5rem; }
  .dashboard-nav-link {
    padding: 0.4rem 0.75rem;
    color: var(--sps-primary);
    text-decoration: none;
    border-radius: 6px;
    font-weight: 500;
    font-size: 0.9rem;
  }
  .dashboard-nav-link:hover {
    background: var(--sps-accent-soft);
    color: var(--sps-primary-hover);
  }
  .dashboard-user { margin-left: auto; display: flex; align-items: center; gap: 1rem; }
  .dashboard-user-email { font-size: 0.875rem; color: #555; }
  .dashboard-btn-logout {
    padding: 0.4rem 0.85rem;
    background: transparent;
    border: 1px solid #ddd;
    border-radius: 6px;
    color: #333;
    font-size: 0.875rem;
    cursor: pointer;
    transition: background 0.2s, border-color 0.2s;
  }
  .dashboard-btn-logout:hover {
    background: #f5f5f5;
    border-color: var(--sps-primary);
    color: var(--sps-primary);
  }
  .dashboard-main { max-width: 960px; margin: 0 auto; padding: 1.5rem; }
  .dashboard-title { margin: 0 0 1rem 0; font-size: 1.5rem; color: #1a1a1a; }
`;

import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import DashboardLayout from "../components/DashboardLayout";
import UserCreateModal from "../components/UserCreateModal";
import * as UserService from "../services/UserService";

export default function Users() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  function loadList() {
    setLoading(true);
    UserService.list()
      .then(setList)
      .catch((err) => {
        setError(err.response?.data?.error || "Erro ao carregar usuários.");
      })
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    loadList();
  }, []);

  function handleDelete(id, name) {
    if (!window.confirm(`Excluir o usuário "${name}"?`)) return;
    setDeletingId(id);
    UserService.remove(id)
      .then(() => setList((prev) => prev.filter((u) => u.id !== id)))
      .catch((err) => {
        alert(err.response?.data?.error || "Erro ao excluir.");
      })
      .finally(() => setDeletingId(null));
  }

  return (
    <DashboardLayout title="Usuários">
      <div className="users-toolbar">
        <button
          type="button"
          className="btn-sps users-btn-new"
          onClick={() => setModalOpen(true)}
        >
          Novo usuário
        </button>
      </div>
      {error && <div className="list-error" role="alert">{error}</div>}
      {loading ? (
        <p className="users-loading">Carregando…</p>
      ) : (
        <div className="table-wrap users-table-wrap">
          <table className="users-table">
            <thead>
              <tr>
                <th>Nome</th>
                <th>E-mail</th>
                <th>Tipo</th>
                <th aria-label="Ações" />
              </tr>
            </thead>
            <tbody>
              {list.map((user) => (
                <tr key={user.id}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td><span className="users-type-badge">{user.type}</span></td>
                  <td>
                    <Link to={`/users/${user.id}`} className="link-sps link-action">Editar</Link>
                    {" · "}
                    <button
                      type="button"
                      className="link-action link-danger"
                      onClick={() => handleDelete(user.id, user.name)}
                      disabled={deletingId === user.id}
                    >
                      {deletingId === user.id ? "Excluindo…" : "Excluir"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {list.length === 0 && (
            <p className="empty-msg">Nenhum usuário cadastrado. Clique em &quot;Novo usuário&quot; para começar.</p>
          )}
        </div>
      )}
      {modalOpen && (
        <UserCreateModal
          onClose={() => setModalOpen(false)}
          onSuccess={() => loadList()}
        />
      )}
      <style>{listStyles}</style>
    </DashboardLayout>
  );
}

const listStyles = `
  .users-toolbar { margin-bottom: 1rem; }
  .users-btn-new { padding: 0.5rem 1rem; }
  .users-loading { color: #666; }
  .list-error {
    background: #fff2f0;
    color: #cf1322;
    padding: 0.5rem 0.75rem;
    border-radius: 6px;
    margin-bottom: 1rem;
  }
  .table-wrap { overflow-x: auto; background: #fff; border-radius: 8px; box-shadow: 0 1px 3px rgba(0,0,0,0.06); }
  .users-table { width: 100%; border-collapse: collapse; }
  .users-table th, .users-table td {
    padding: 0.75rem 1rem;
    text-align: left;
    border-bottom: 1px solid #eee;
  }
  .users-table th {
    font-weight: 600;
    background: var(--sps-primary-light);
    color: var(--sps-primary);
    font-size: 0.85rem;
  }
  .users-table tbody tr:hover { background: #fafafa; }
  .users-type-badge {
    display: inline-block;
    padding: 0.2rem 0.5rem;
    border-radius: 4px;
    font-size: 0.8rem;
    background: var(--sps-accent-soft);
    color: var(--sps-primary);
  }
  .link-action { background: none; border: none; cursor: pointer; font-size: inherit; padding: 0; text-decoration: none; }
  .link-action:hover { text-decoration: underline; }
  .link-danger { color: #cf1322; }
  .link-danger:hover { color: #a8071a; }
  .empty-msg { color: #666; padding: 1.5rem; text-align: center; background: #fff; border-radius: 8px; }
`;

import api from "../utils/api";

export async function list() {
  const { data } = await api.get("/users");
  return data;
}

export async function get(id) {
  const { data } = await api.get(`/users/${id}`);
  return data;
}

export async function create(userData) {
  const { data } = await api.post("/users", userData);
  return data;
}

export async function update(id, userData) {
  const { data } = await api.put(`/users/${id}`, userData);
  return data;
}

export async function remove(id) {
  await api.delete(`/users/${id}`);
}

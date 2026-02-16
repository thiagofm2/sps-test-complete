let nextId = 2;

const users = [
  {
    id: 1,
    name: "admin",
    email: "admin@spsgroup.com.br",
    type: "admin",
    password: "1234",
  },
];

function findAll() {
  return [...users];
}

function findById(id) {
  return users.find((u) => u.id === Number(id));
}

function findByEmail(email) {
  return users.find((u) => u.email.toLowerCase() === email.toLowerCase());
}

function create(data) {
  const { email, name, type, password } = data;
  const id = nextId++;
  const user = { id, email, name, type, password };
  users.push(user);
  return user;
}

function update(id, data) {
  const index = users.findIndex((u) => u.id === Number(id));
  if (index === -1) return null;
  const current = users[index];
  const updated = {
    ...current,
    ...data,
    id: current.id,
  };
  users[index] = updated;
  return updated;
}

function remove(id) {
  const index = users.findIndex((u) => u.id === Number(id));
  if (index === -1) return false;
  users.splice(index, 1);
  return true;
}

function toPublic(user) {
  if (!user) return null;
  const { password, ...rest } = user;
  return rest;
}

module.exports = {
  users,
  findAll,
  findById,
  findByEmail,
  create,
  update,
  remove,
  toPublic,
};

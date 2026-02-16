# SPS Test - Front-end e Back-end

Projeto com API REST (Node.js) e interface React para gerenciamento de usuários, com autenticação JWT.

## Credenciais do admin

- **E-mail:** `admin@spsgroup.com.br`
- **Senha:** `1234`

## Como rodar

### Opção 1: Rodar os dois projetos de uma vez (recomendado)

Na **raiz do repositório** existe um `package.json` com scripts para instalar e subir backend e frontend juntos:

```bash
# Na raiz do projeto (sps-test-complete)
npm run install:all
npm run dev
```

- `install:all` — instala as dependências da raiz, do `backend` e do `frontend`.
- `dev` — sobe a API e o React ao mesmo tempo (logs em cores: backend em azul, frontend em verde).

A API fica em `http://localhost:3000` e o front-end em `http://localhost:3001` (portas diferentes para não conflitar).

### Opção 2: Rodar backend e frontend separados

**Back-end**

```bash
cd backend
npm install
npm run dev
```

(Opcional) Crie `backend/.env` com `PORT=3000` e `JWT_SECRET=...` se quiser customizar.

**Front-end**

Em outro terminal:

```bash
cd frontend
npm install
npm start
```

(Opcional) Crie `frontend/.env` com `REACT_APP_SERVER_URL=http://localhost:3000` se a API estiver em outra URL.

Acesse o app no navegador, faça login com as credenciais do admin e use a lista de usuários para cadastrar, editar e excluir.

## O que a aplicação faz

### Back-end (Node.js)

- Banco de usuários em memória (já existe usuário admin).
- Rota `POST /auth/login` para login (retorna token JWT).
- Rotas protegidas por token:
  - `GET /users` – lista usuários
  - `POST /users` – cadastrar (email, nome, type, password)
  - `GET /users/:id` – obter um usuário
  - `PUT /users/:id` – editar usuário
  - `DELETE /users/:id` – excluir usuário
- Impede e-mail duplicado no cadastro e na edição.

### Front-end (React)

- Página de **login** que consome a API e guarda o token (localStorage).
- Apenas usuários logados acessam:
  - **Lista de usuários**
  - **Cadastro** de novo usuário
  - **Edição** e **exclusão** de usuários.
- Interface simples e funcional, com tratamento de erros e feedback visual.

## Estrutura

- `backend/` – API Express (rotas, middleware JWT, “banco” em memória).
- `frontend/` – Create React App com React Router, contexto de autenticação, serviços de API e páginas de login e CRUD de usuários.

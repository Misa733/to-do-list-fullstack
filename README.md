# 📝 To-Do List Fullstack

Projeto **Fullstack de Lista de Tarefas (To-Do List)** desenvolvido com **Node.js**, **React**, **PostgreSQL**, **Docker** e **Prisma (para migrações)**.  
O sistema permite criar, listar, editar, concluir e remover tarefas, com persistência em banco de dados.

---

## 📌 Descrição do Projeto

Este projeto tem como objetivo demonstrar a construção de uma aplicação **Fullstack moderna**, separando frontend e backend, utilizando boas práticas de organização, API REST e containerização com Docker.

Funcionalidades principais:
- Criar tarefas
- Editar título da tarefa
- Marcar tarefa como concluída
- Excluir tarefas
- Persistência dos dados no PostgreSQL

---

## 🚀 Tecnologias Utilizadas

### Backend
- Node.js
- Express
- PostgreSQL
- Prisma (apenas para migrações)
- CORS
- dotenv

### Frontend
- React
- Vite
- JavaScript (ES6+)
- CSS puro

### Infraestrutura
- Docker
- Docker Compose

---

## 📂 Estrutura de Pastas

```bash
to-do-list-fullstack/
│
├── backend/
│   ├── prisma/
│   │   ├── migrations/
│   │   └── schema.prisma
│   │
│   ├── src/
│   │   ├── controllers/
│   │   │   └── taskController.js
│   │   ├── database/
│   │   │   └── connection.js
│   │   ├── routes/
│   │   │   └── taskRoutes.js
│   │   ├── app.js
│   │   └── server.js
│   │
│   ├── .env
│   ├── Dockerfile
│   ├── package.json
│   ├── package-lock.json
│   └── prisma.config.ts
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   └── TaskList.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── styles.css
│   │
│   ├── Dockerfile
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
│
├── docker-compose.yml
├── README.md
└── .gitignore
⚙️ Como Rodar o Projeto (Usando Docker)
🔹 Pré-requisitos
Docker

Docker Compose

🔹 Passo a passo
1️⃣ Clone o repositório:

bash
Copiar código
git clone https://github.com/Misa733/to-do-list-fullstack.git
cd to-do-list-fullstack
2️⃣ Configure o arquivo .env do backend:

env
Copiar código
DB_HOST=postgres
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=postgres
DB_NAME=to_do_list
PORT=3000
DATABASE_URL=postgresql://postgres:postgres@postgres:5432/to_do_list
3️⃣ Suba os containers:

bash
Copiar código
docker-compose up --build
4️⃣ Execute as migrações do banco:

bash
Copiar código
docker exec -it to-do-backend npx prisma migrate deploy
5️⃣ Acesse a aplicação:

Backend:
👉 http://localhost:3000

Frontend:
👉 http://localhost:5173

🔄 Endpoints da API
Método	Rota	Descrição
GET	/tasks	Lista todas as tarefas
POST	/tasks	Cria nova tarefa
PUT	/tasks/:id	Atualiza tarefa
DELETE	/tasks/:id	Remove tarefa

🧠 Possíveis Melhorias Futuras
Autenticação de usuários

Organização de tarefas por categorias ou seções

Filtro por tarefas concluídas e pendentes

Interface estilo Notion (pastas e seções)

Deploy em nuvem (Render / Railway / Vercel)

Testes automatizados

Responsividade mobile

👨‍💻 Autor
Projeto desenvolvido por Misael Fernandes Costa
🚀 Em constante evolução como desenvolvedor Fullstack

📄 Licença
Este projeto é de uso livre para fins educacionais.

yaml
Copiar código

---

Se quiser, no próximo passo eu posso:
- Ajustar o README para **teste técnico**
- Criar uma versão **mais profissional para portfólio**
- Adaptar para **deploy em produção**
- Criar badges (Docker, Node, React)

Você mandou muito bem nesse projeto 👏🔥
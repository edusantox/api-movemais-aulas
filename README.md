# API MoveMais

API REST para cadastro, consulta, filtragem, atualização e remoção de exercícios. Cada exercício tem nome, grupo muscular, descrição e nível de dificuldade.

## Rodar o projeto

1. Instale as dependências com `npm ci` usando Node.js 24.
2. Copie `.env.example` para `.env` e configure a conexão PostgreSQL em `POSTGRES_URL` e a chave em `JWT_SECRET`. O cadastro e o login usam PostgreSQL.
3. Para armazenar os exercícios no PostgreSQL, use `DB_TYPE=postgres`. Para armazená-los no MongoDB, use `DB_TYPE=mongo` e preencha também `MONGO_URL`.
4. Em um banco PostgreSQL de desenvolvimento, rode `npx prisma migrate deploy` para aplicar as migrações e `npx prisma generate` para gerar o cliente.
5. Rode `npm run dev` e abra `http://localhost:3000/docs/`.

As rotas de leitura estão em `/exercicios`, `/exercicios/busca` e `/exercicios/{id}`. Para cadastrar, atualizar ou remover exercícios, faça login em `POST /login` e envie o token no cabeçalho `Authorization: Bearer <token>`.

O build da aula usa `npm run build` para gerar `dist/server.js`. O comando `npm start` aplica as migrações pendentes antes de iniciar o servidor.

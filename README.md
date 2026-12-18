# API MoveMais

API REST para cadastro, consulta, filtragem, atualização e remoção de exercícios. Cada exercício tem nome, grupo muscular, descrição e nível de dificuldade.

## Rodar o projeto

1. Instale as dependências com `npm ci` usando Node.js 24.
2. Copie `.env.example` para `.env`. Use uma conexão PostgreSQL do MoveMais em `POSTGRES_URL` e defina `JWT_SECRET`. O cadastro e o login usam PostgreSQL. Na URL, adicione `?schema=movemais` se ela ainda não tiver parâmetros ou `&schema=movemais` se já tiver parâmetros como `sslmode`.
3. Para armazenar os exercícios no PostgreSQL, use `DB_TYPE=postgres`. Para armazená-los no MongoDB, use `DB_TYPE=mongo` e preencha também `MONGO_URL` com a conexão do projeto. A API usa o banco MongoDB `movemais`.
4. Rode `npx prisma migrate deploy` para criar as tabelas no schema `movemais` e `npx prisma generate` para gerar o cliente.
5. Rode `npm run dev` e abra `http://localhost:3000/docs/`.

## Testar a API no Swagger

1. Crie uma conta com `POST /register`, enviando `name`, `email` e `password`.
2. Faça login com `POST /login`, enviando `email` e `password`.
3. Copie o campo `token` da resposta, clique em **Authorize**, cole o valor do token e teste uma operação de escrita em `/exercicios`. O Swagger envia o cabeçalho `Authorization: Bearer <token>` automaticamente. O token expira em 15 segundos. Faça login novamente para obter outro.

As rotas de leitura `GET /exercicios`, `GET /exercicios/busca` e `GET /exercicios/{id}` são públicas.

O build da aula usa `npm run build` para gerar `dist/server.js`. O comando `npm start` aplica as migrações pendentes antes de iniciar o servidor.

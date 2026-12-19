# airc-n-c

API de estudo com Express e Mongoose. A rota `POST /users` devolve uma resposta de demonstração. Ela ainda não grava usuários.

## Executar no Git Bash

Use Node.js 22, Yarn Classic e um MongoDB de desenvolvimento. A partir da raiz do repositório, instale as dependências e crie o arquivo de configuração local.

```bash
cd backend
corepack yarn@1.22.22 install --frozen-lockfile
cp -n .env.example .env
npm start
```

O exemplo usa MongoDB em `127.0.0.1:27017`. Para outro banco, configure `MONGODB_URI` no ambiente do processo. Evite armazenar segredos em pastas sincronizadas. O arquivo `.env` é opcional e ignorado pelo Git. A API escuta na porta 3333 depois que o banco aceita a conexão.

```bash
curl -X POST http://localhost:3333/users
```

## Testes

Execute `npm test` em `backend/`. Os testes simulam a conexão do Mongoose e exercitam a rota HTTP em uma porta temporária. Não é necessário um banco ativo.

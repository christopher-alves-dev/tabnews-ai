# AGENTS.md

## Sobre o projeto

Implementação do [TabNews](https://www.tabnews.com.br) para o [curso.dev](https://curso.dev), construída com a ajuda de agentes de IA.

## Comandos

- `npm install`: instala as dependências
- `docker compose up -d`: sobe o Postgres local (credenciais em `.env.development`)
- `npm run dev`: servidor de desenvolvimento (http://localhost:3000)
- `npm run build`: build de produção
- `npm start`: serve o build de produção
- `npm run lint`: verifica o código com ESLint
- `npm run format`: formata o código com Prettier
- `npm run format:check`: verifica a formatação sem alterar arquivos
- `npm test`: sobe o Postgres, faz o build e roda os testes com Vitest contra o servidor de produção

## Convenções

- Preferir a solução mais simples possível, com o mínimo de código.
- Seguir as convenções modernas do Next.js.
- Textos, mensagens de commit e documentação em português.
- Branch principal: `main`.
- Toda rota precisa de um teste E2E em `tests/`, que acessa o servidor e o banco de dados de verdade (sem mocks).

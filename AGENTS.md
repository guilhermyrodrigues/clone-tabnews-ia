# AGENTS.md - Diretrizes e Contexto do Projeto

## 📌 Visão Geral

- **Nome do Projeto:** `clone-tabnews-ia`
- **Descrição:** Implementação de um clone do [TabNews](https://tabnews.com.br) desenvolvida como parte do [curso.dev](https://curso.dev), utilizando o auxílio de agentes de inteligência artificial durante a construção.

---

## 🛠️ Stack Tecnológica

- **Runtime / Ambiente:** Node.js
- **Framework Web:** Next.js (App Router)
- **Biblioteca de Interface:** React
- **Banco de Dados:** PostgreSQL 19.0 (via Docker)
- **Testes:** Vitest
- **Gerenciador de Pacotes:** `npm`

---

## 🧪 Regras de Testes

- **Testes E2E obrigatórios para todas as rotas:** Toda rota criada na aplicação (páginas ou endpoints de API) **precisa** ter um teste E2E que faça requisições reais ao servidor da aplicação e acesse o banco de dados real (sem mocks do servidor ou do banco).

---

## 🔀 Fluxo de Trabalho Git (GitHub Flow)

- **Seguir o GitHub Flow:** Toda alteração deve ser desenvolvida em uma branch dedicada e integrada à `main` via Pull Request (PR).
- **Partir sempre da `main` atualizada:** Antes de criar uma nova branch, certifique-se de atualizar a `main` local com o remoto (`git checkout main && git pull origin main`).
- **Limpeza após o merge:** Depois do merge do Pull Request, apague sempre a branch local e a branch remota, e atualize a `main` local.

---

## 🚀 Comandos Principais

| Comando                 | Descrição                                         |
| ----------------------- | ------------------------------------------------- |
| `npm run dev`           | Inicia o servidor de desenvolvimento local        |
| `npm run build`         | Compila o projeto para produção                   |
| `npm start`             | Inicia a aplicação em modo de produção            |
| `npm test`              | Executa o build e os testes E2E com o Vitest      |
| `npm run services:up`   | Sobe os serviços locais no Docker (PostgreSQL)    |
| `npm run services:stop` | Para os serviços locais no Docker                 |
| `npm run services:down` | Para e remove os containers dos serviços locais   |
| `npm run lint`          | Executa a verificação de código com o ESLint      |
| `npm run format`        | Formata os arquivos do projeto com o Prettier     |
| `npm run format:check`  | Verifica a formatação dos arquivos sem alterá-los |

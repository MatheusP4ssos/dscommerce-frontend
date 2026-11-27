# DSCommerce Frontend

Frontend de portfólio para a API DSCommerce. Projeto React + TypeScript com Vite, CSS puro e deploy na Vercel.

## Funcionalidades

- Home com apresentação do projeto, categorias e produtos em destaque.
- Catálogo com filtro por categoria e paginação.
- Página de detalhe do produto.
- Login demo com `POST /auth/login`; token mantido apenas em memória.
- Cadastro com `POST /users`, habilitado somente em desenvolvimento/preview.
- Estados de carregamento, erro, retry para `503` e página 404.

## Executar localmente

```bash
npm install
cp .env.example .env.local
npm run dev
```

Variáveis:

| Variável | Descrição |
|---|---|
| `VITE_API_URL` | URL base da API, sem barra final. Exemplo: `http://localhost:8081`. |
| `VITE_ENABLE_SIGNUP` | `true` para mostrar o cadastro; em produção deixar `false` ou não definir. |

Apenas variáveis com prefixo `VITE_` são expostas ao navegador. Nunca colocar `JWT_SECRET`, `DATABASE_URL`, `DB_PASSWORD` ou senha admin neste projeto.

## Scripts

```bash
npm run dev
npm run build
npm run lint
npm run preview
```

## Deploy

O deploy é feito na Vercel a partir do repositório GitHub `dscommerce-frontend`:

- Framework Preset: `Vite`.
- Build Command: `npm run build`.
- Output Directory: `dist`.
- Variável de ambiente: `VITE_API_URL=https://dscommerce-kyjz.onrender.com`.
- `vercel.json` adiciona rewrite SPA para `/index.html`.

Depois do deploy, atualizar `CORS_ORIGINS` no Render para incluir o domínio `.vercel.app` e `http://localhost:5173`, e fazer redeploy da API.

## Estrutura

```text
src/
  components/       Layout, cards e estados de UI
  lib/              API, autenticação, formatação e erros
  pages/            Home, Products, ProductDetail, Login e NotFound
  types.ts          Tipos dos DTOs da API
  vite-env.d.ts     Tipos das variáveis VITE_
```

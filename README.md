# BestBuy Frontend

Loja demo de portfólio com marca BestBuy, integrada à API DSCommerce. Projeto React + TypeScript com Vite, CSS puro e deploy na Vercel.

## Funcionalidades

- Home com banner de ofertas, carrossel infinito de produtos, categorias e vitrine.
- Catálogo com filtro por categoria, paginação e busca local por nome via `?q=`.
- Carrinho local com quantidade, remoção e subtotal; checkout permanece demonstrativo.
- Página de detalhe do produto com ação de adicionar ao carrinho.
- Login demo com `POST /auth/login`; token mantido apenas em memória.
- Cadastro com `POST /users`, habilitado somente em desenvolvimento/preview.
- Estados de carregamento, erro, retry para `503`, reduced motion e página 404.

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

Deploy validado em produção: https://dscommerce-frontend-zeta.vercel.app

O domínio acima é o alias de produção atual da Vercel; URLs de deploy específicas podem continuar servindo versões antigas.

O deploy é feito na Vercel a partir do repositório GitHub `dscommerce-frontend`:

- Framework Preset: `Vite`.
- Build Command: `npm run build`.
- Output Directory: `dist`.
- Variáveis de ambiente: `VITE_API_URL=https://dscommerce-kyjz.onrender.com` em Production/Preview e `VITE_ENABLE_SIGNUP=true` apenas em Preview.
- `vercel.json` adiciona rewrite SPA para `/index.html`.

`CORS_ORIGINS` no Render inclui `http://localhost:3000`, `http://localhost:5173`, `http://127.0.0.1:5173`, `https://dscommerce-frontend-zeta.vercel.app`, `https://dscommerce-frontend-f849lsafe-matheusp4ssos.vercel.app` e `https://dscommerce-frontend-git-main-matheusp4ssos.vercel.app`. Após alterar CORS, fazer redeploy da API.

## Estrutura

```text
src/
  components/       Layout, cards e estados de UI
  lib/              API, autenticação, formatação e erros
  pages/            Home, Products, ProductDetail, Login e NotFound
  types.ts          Tipos dos DTOs da API
  vite-env.d.ts     Tipos das variáveis VITE_
```

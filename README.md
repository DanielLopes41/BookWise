![BookWise Preview](https://github.com/user-attachments/assets/f78873e0-6459-45dc-ba60-bea926a087b7)

# BookWise

Aplicação Full Stack de catálogo e avaliação de livros desenvolvida com **Next.js, TypeScript, Prisma, PostgreSQL e NextAuth**.

- **Demonstração online:** https://book-wise-mu.vercel.app

## Funcionalidades

- Autenticação OAuth com GitHub e Google via **NextAuth.js**
- Exploração de livros por categoria e busca por título ou autor
- Publicação de avaliações vinculadas à sessão autenticada do usuário
- Visualização de histórico pessoal de leituras e avaliações recentes

## Stack

- **Front-end:** Next.js (Pages Router), React, TypeScript, Stitches, Radix UI, React Query, Axios
- **Back-end & Banco:** Next.js API Routes, Prisma ORM, PostgreSQL
- **Autenticação:** NextAuth.js (`@next-auth/prisma-adapter`)

## Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto com:

```env
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="sua-chave-secreta-aleatoria"

GITHUB_ID="seu-github-client-id"
GITHUB_SECRET="seu-github-client-secret"

GOOGLE_ID="seu-google-client-id"
GOOGLE_SECRET="seu-google-client-secret"

DATABASE_URL="postgresql://usuario:senha@localhost:5432/bookwise?schema=public"
DATABASE_DIRECT_URL="postgresql://usuario:senha@localhost:5432/bookwise?schema=public"
```

## Como Executar Localmente

```bash
git clone https://github.com/DanielLopes41/BookWise.git
cd BookWise
npm install
npx prisma migrate dev
npm run dev
```

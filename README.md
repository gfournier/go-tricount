# Tricount — Split expenses with friends

A simple expense-splitting app: create a group, log who paid for what, and see the minimal transfers needed to settle all debts.

## Stack

- **Next.js 16** (App Router, Server Actions)
- **Neon Postgres** (serverless)
- **Drizzle ORM**
- **Tailwind CSS**
- Deployed on **Vercel**

## Getting started

### 1. Set up the database

Create a free project on [neon.tech](https://neon.tech), copy the connection string.

```bash
cp .env.example .env.local
# Edit .env.local and fill in DATABASE_URL
```

### 2. Apply the schema

```bash
npm install
npm run db:push
```

### 3. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy to Vercel

1. Import the repo in [vercel.com](https://vercel.com)
2. Add environment variable: `DATABASE_URL` = your Neon connection string
3. Deploy — migrations run automatically as part of the build

## Features

- ✅ Create a group with any number of friends
- ✅ Share via a short URL (no account needed)
- ✅ Add expenses: who paid, how much, split among whom
- ✅ Per-person balance overview (green = is owed, red = owes)
- ✅ Minimal settlement plan ("Alice pays Bob $12.50")

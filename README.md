# TinyLink

A tiny URL shortener built with Next.js, Tailwind CSS, and MongoDB. Supports creating short links, redirects, statistics, deletion, and health endpoint.

## Features

- Create short links with optional custom codes (unique)
- Redirect and click tracking
- Statistics page
- Dashboard with search, delete link button, copy buttons, table
- Health endpoint `/healthz` returns JSON

---

## Tech

- Next.js 16
- Tailwind CSS
- MongoDB
- Deployed on Vercel

---

## Getting started

1. Clone and install:

```bash
npm i
```

2. Create database on MongoDB and copy the connection string.

3. Configure environment:

```bash
cp .env.example .env
# Fill DATABASE_URL and NEXT_PUBLIC_BASE_URL
```

4. Dev server:

```bash
npm run dev
```

Visit http://localhost:3000

---

## Routes

- `/` → Dashboard
- `/code/:code` → Statistics page
- `/:code` → Redirect to Target URL
- `/healthz` → Health JSON

---

## Deployment

### Vercel
- Import repository
- Set environment variables:
  - `DATABASE_URL`
  - `NEXT_PUBLIC_BASE_URL` (e.g., your Vercel URL)
  - `APP_VERSION` (e.g., `1.0`)
- Add build command: `npm run build`
- Deploy

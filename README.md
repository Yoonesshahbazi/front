# Coremega Front

React + Vite frontend for Coremega (PlayStation / Xbox price comparison).

## Setup

```bash
npm install
cp .env.example .env
npm run dev
```

## Env

```
VITE_API_BASE_URL=http://127.0.0.1:8000/api/v1
```

## Deploy

Vercel — keep `VITE_API_BASE_URL=/api/v1` so auth cookies stay first-party via `/api` rewrites (do not point at the Railway host).

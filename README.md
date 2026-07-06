# mini-notes

Tiny Express + Postgres API used to verify that an AI-DevOps-Engineer deploy
can store data in a real database.

## Endpoints

| Method | Path     | Description                              |
|--------|----------|------------------------------------------|
| GET    | `/`      | Health check, reports if DB is configured |
| POST   | `/notes` | Store a note: `{"text": "hello"}`         |
| GET    | `/notes` | List all stored notes                     |

## Config

| Env var        | Description                       |
|----------------|-----------------------------------|
| `DATABASE_URL` | Postgres connection string        |
| `PORT`         | Listen port (default 3000)        |

## Run locally

```bash
npm install
DATABASE_URL=postgres://... npm start
```

# TaskFlow API — AGENTS.md

## Commands

| Command | Action | Note |
|---|---|---|
| `npm run dev` | Dev server with hot-reload (`ts-node-dev --transpile-only`) | **Skips typecheck** — no type errors shown |
| `npm run build` | `tsc` — typecheck + compile `src/` → `dist/` | Only way to see type errors |
| `npm start` | Run compiled `dist/index.js` | Requires build first |
| `npm test` | Placeholder — exits with error | No test framework installed |

## Stack

- **Express 5** — async error handling differs from v4 (native async support)
- **TypeScript 6**, target ES2020, CommonJS modules
- **PostgreSQL** via `pg` Pool (raw SQL, no ORM or migrations)

## Entrypoint

`src/index.ts` → compiled to `dist/index.js`. Export default `app` for potential import.

## Gotchas

- **CORS registered twice** `src/index.ts:19` and `:22`. First is intentional, second is a duplicate bug.
- **No linter or formatter** — only typechecking via `tsc`
- **dotenv.config()** called in both `src/index.ts` and `src/config/database.ts` (redundant but intentional for module independence)
- **Comments are in Spanish** (educational project)
- `.env.example` is empty — copy `.env` or configure `PORT` + `DATABASE_URL` manually
- **PostgreSQL must be running locally** at `DATABASE_URL` from `.env`

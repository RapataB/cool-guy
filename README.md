# AI Companion App (Starter)

Full‑stack starter for an AI character chat app.

## Stack
- Frontend: React + Vite + Tailwind
- Backend: Node + Express + MongoDB + JWT
- LLM: OpenAI or OpenRouter (switch via env), plus a `mock` mode

## Quick Start

### 1) Clone & install
```bash
# in repo root
cd backend && npm i && cd ..
cd frontend && npm i && cd ..
```

### 2) Env

* Copy `.env.example` to `backend/.env` and `frontend/.env`
* Set your keys: `OPENAI_API_KEY` or `OPENROUTER_API_KEY`
* Optionally set `LLM_PROVIDER=mock` to test without costs

### 3) Run

```bash
# terminal A
cd backend && npm run dev
# http://localhost:5000

# terminal B
cd frontend && npm run dev
# http://localhost:5173
```

### 4) Seed preset characters

```bash
cd backend && npm run seed
```

### 5) Accounts

* Register on the frontend, then you can create custom characters and chat.

## API (quick)

* `POST /api/auth/register` { email, password, displayName }
* `POST /api/auth/login` { email, password }
* `GET /api/characters` (auth) list preset + user characters
* `POST /api/characters` (auth) create
* `PUT /api/characters/:id` (auth) update (owner only)
* `DELETE /api/characters/:id` (auth) delete (owner only)
* `POST /api/chat/send` (auth) { characterId, message } → { reply }

## Notes

* Messages are stored and last 20 are used for context.
* Swap LLM provider in `LLM_PROVIDER` env.
* For prod, add rate limiting, content filtering, streaming responses, and WebSocket for live tokens.


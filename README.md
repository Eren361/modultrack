# RoomTrack – Full-Stack Skeleton (Vue 3 + Express + MongoDB)

A minimal, production-ready-ish starter for a room management dashboard.

## Features
- **Client**: Vue 3 (Composition API), TypeScript, Vite, basic components (list + form), simple API client.
- **Server**: Express + TypeScript, Mongoose, modular routes/controllers, Zod validation, error middleware.
- **DX**: ESLint + Prettier configs, `.env.example`, `docker-compose.yml` for API + MongoDB, seed script stub.

> ⚠️ This is a skeleton meant for learning and showcasing structure. Flesh out as needed.

---

## Quickstart

### 1) Run with Docker (recommended)
```bash
# from project root
docker compose up --build
```
- API on http://localhost:4000
- MongoDB on mongodb://localhost:27017/roomtrack
- Client on http://localhost:5173

### 2) Manual local run
**Server**
```bash
cd server
npm i
npm run dev
```
**Client**
```bash
cd client
npm i
npm run dev
```

---

## Environment
Copy `.env.example` to `server/.env` and adjust if needed:
```
PORT=4000
MONGO_URI=mongodb://localhost:27017/roomtrack
JWT_SECRET=devsecret
```

---

## API (preview)
- `GET    /api/rooms` – list (supports `status`, `building`, `q`, `page`, `limit`)
- `POST   /api/rooms` – create
- `PATCH  /api/rooms/:id` – update
- `DELETE /api/rooms/:id` – remove
- `GET    /health` – healthcheck

---

## Roadmap
- Auth (JWT/cookie), roles
- Tests (Vitest/Jest + supertest)
- CI (GitHub Actions)
- Pagination component, toasts, optimistic updates

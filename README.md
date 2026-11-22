# PulseBoard by Acme Cloud (`specx-brownfield-demo`)

Polished full-stack brownfield engineering dashboard (**Node.js 24 + Express 5 + built-in SQLite** backend and **React 19 + TypeScript + Tailwind CSS v4** frontend) built to showcase **SpecX** + **WorkX** + **Spec DB**.

For the full presenter walkthrough, copy-paste one-line demo prompts, Slack pipeline step, and reset instructions, see **[DEMO_GUIDE.md](DEMO_GUIDE.md)**.

## Quick Start

```bash
npm install
npm run dev
```

- **Dashboard UI (Vite + React 19):** `http://localhost:5188`
- **REST API (Express 5 + SQLite):** `http://localhost:3188/api/tasks`
- **API Reference:** [`docs/API.md`](docs/API.md)
- **SQLite Database:** Auto-created & seeded at `data/pulseboard.db` on first start (gitignored)

## Verify Tests & Build

```bash
npm test
npm run build
```

## Reset Repo & SQLite DB Between Demo Runs

```bash
npm run reset:demo
# (runs: git reset --hard origin/main && git clean -fd && rm -f data/*.db*)
```

## Architecture (Aligned with `Team Engineering Standards`)

```text
server/
  domain/Task.ts                # Domain types & input validators (STD-BACKEND-LAYER)
  db/database.ts                # node:sqlite DatabaseSync + 6 seeded tasks
  repositories/TaskRepository.ts# SQLite queries encapsulated in repository (STD-BACKEND-LAYER)
  routes/taskRoutes.ts          # RESTful /api/tasks routes (STD-REST, STD-ENVELOPE)
  app.ts                        # Express app + /api/health + error middleware
  index.ts                      # Server entry point (:3001)
src/
  types/task.ts                 # Shared Task, envelope, & team metadata types
  api/taskApi.ts                # Typed TaskApiClient (STD-FRONTEND-ARCH)
  components/                   # Modular UI components with aria-label & data-testid (STD-FRONTEND-UX)
  App.tsx                       # Dashboard layout (Header, KPIs, Board, Sidebar, Footer)
tests/
  tasks.api.test.ts             # Supertest + :memory: SQLite REST API tests (STD-TESTING)
  TaskBoard.ui.test.tsx         # React Testing Library UI tests (STD-TESTING)
```

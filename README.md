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

## Architecture

The team's rules live in the **Engineering Playbook** spec in SpecX. The backend uses three layers, and each layer only calls the one below it: **Controller → Service → Repository**.

```text
server/
  controllers/taskController.ts  # HTTP only: parse request, call service, send response
  services/TaskService.ts        # Business logic: validation and rules
  repositories/TaskRepository.ts # SQL only (node:sqlite)
  domain/Task.ts                 # Types and input validators
  domain/errors.ts               # DomainValidationError (400), NotFoundError (404)
  db/database.ts                 # SQLite schema + 6 seeded tasks
  app.ts                         # Wires the layers, /api/health, error handler
  index.ts                       # Server entry point (:3188)
src/
  api/taskApi.ts                 # Typed TaskApiClient: all HTTP goes through it
  components/                    # Small, focused UI components
  types/task.ts                  # Shared Task types
  App.tsx                        # Dashboard layout
tests/
  tasks.api.test.ts              # Supertest API tests on an in-memory SQLite database
  TaskBoard.ui.test.tsx          # React Testing Library UI tests
```

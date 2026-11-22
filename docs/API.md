# PulseBoard REST API Reference

Base path: `/api`

## Conventions

- **Resource-oriented URLs (`STD-REST`):** Endpoints use plural resource nouns (`/api/tasks`, `/api/tasks/:id`). Collection filtering uses query parameters rather than RPC action verbs in URLs.
- **Success envelope (`200 OK`, `201 Created`):** `{ "data": <payload> }` (`STD-ENVELOPE`).
- **Location header (`201 Created`):** Newly created resources return `Location: /api/<resource>/:id`.
- **Empty success (`204 No Content`):** Resource deletions return an empty body.
- **Error envelope (`400 Bad Request`, `404 Not Found`):**
  ```json
  {
    "error": {
      "code": "VALIDATION_ERROR",
      "message": "Human-readable explanation."
    }
  }
  ```

---

## `GET /api/health`

Returns API service and SQLite storage readiness.

- **Status:** `200 OK`
- **Response:**
  ```json
  {
    "data": {
      "service": "pulseboard-api",
      "storage": "sqlite",
      "status": "ok",
      "version": "1.0.0"
    }
  }
  ```

---

## `GET /api/tasks`

Lists tasks ordered newest-first, with optional query filtering.

- **Query Parameters:**
  - `status` *(optional)* — `todo` | `in_progress` | `done`
  - `category` *(optional)* — `Backend` | `Frontend` | `Infra` | `UX`
  - `q` *(optional)* — case-insensitive search across `title`, `taskKey`, and `assignee`
- **Responses:**
  - `200 OK` — `{ "data": Task[] }`
  - `400 Bad Request` — `VALIDATION_ERROR` if `status` or `category` is outside the allowed enum

---

## `GET /api/tasks/:id`

Fetches a single task by ID.

- **Responses:**
  - `200 OK` — `{ "data": Task }`
  - `404 Not Found` — `{ "error": { "code": "NOT_FOUND", "message": "Task not found." } }`

---

## `POST /api/tasks`

Creates a new task in `todo` status with an auto-assigned `PLS-xxx` key.

- **Request Body:**
  ```json
  {
    "title": "Implement cursor pagination on audit export",
    "description": "Optional context (max 500 chars)",
    "priority": "high",
    "category": "Backend",
    "assignee": "Maya Chen"
  }
  ```
  *(`title` is required, max 140 chars. `priority` defaults to `"medium"`, `category` defaults to `"Backend"`, `assignee` defaults to `"Maya Chen"`.)*
- **Responses:**
  - `201 Created` — sets `Location: /api/tasks/:id` header and returns `{ "data": Task }`
  - `400 Bad Request` — `VALIDATION_ERROR`

---

## `PATCH /api/tasks/:id`

Partially updates one or more attributes on an existing task.

- **Request Body:** JSON object with at least one of `{ "title", "description", "status", "priority", "category", "assignee" }`.
- **Responses:**
  - `200 OK` — `{ "data": Task }`
  - `400 Bad Request` — `VALIDATION_ERROR` if body is empty or field value is invalid
  - `404 Not Found` — `NOT_FOUND` if task ID does not exist

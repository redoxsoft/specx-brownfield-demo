# SpecX + WorkX Brownfield Development Demo Guide

This runbook walks through a **5–7 minute live demo** showing how teams ship features in an existing ("brownfield") codebase predictably using:

- **SpecX** — structured Feature Specs, `Team Engineering Standards` (`STD-*`), and living `PulseBoard Release Notes`
- **WorkX** — multi-step pipelines with clear run logs and instant workflow customization
- **Spec DB** — one-click `Brownfield Demo` starter collection

**Repository:** [https://github.com/redoxsoft/specx-brownfield-demo](https://github.com/redoxsoft/specx-brownfield-demo)

---

## SpecX Workspace Folder Hierarchy

Imported reusable assets stay untouched in `Brownfield Demo/`, while runtime artifacts for this repo are automatically organized under a top-level **`PulseBoard/`** folder:

```text
SpecX Workspace Root/
├── Brownfield Demo/                        # Imported reusable pack (never mutated)
│   ├── Brownfield Feature Spec Template
│   └── Team Engineering Standards
└── PulseBoard/                             # Created automatically during the demo
    ├── Feature Specs/
    │   └── <Feature Name> - Feature Spec
    └── Release Notes/
        └── PulseBoard Release Notes
```

---

## 1. One-Time Setup

### A. Clone & Start PulseBoard Locally

```bash
git clone https://github.com/redoxsoft/specx-brownfield-demo.git
cd specx-brownfield-demo
npm install
npm test
npm run dev
```

Open **`http://localhost:5188`** to verify **PulseBoard by Acme Cloud**:
- Branded header (live search, team avatars, `+ Add Task` drawer trigger)
- 4 KPI summary cards (`Total Tasks`, `In Progress`, `Completed %`, `High Priority Open`)
- Status filter tabs + compact/comfortable density toggle + 6 SQLite-seeded tasks (`PLS-101`–`PLS-106`)
- Category Breakdown & Team Workload sidebar widgets + live `REST API · SQLite (1.0.0)` footer
- Baseline REST API documentation in **`docs/API.md`**

### B. Import the `Brownfield Demo` Collection into Your Workspace

1. **In SpecX (`Explore -> Brownfield Demo`):** Click **Import All (2)** to import:
   - `Brownfield Feature Spec Template` *(Template)*
   - `Team Engineering Standards` *(Spec — rules `STD-REST` through `STD-TESTING`)*
2. **In WorkX (`Explore -> Brownfield Demo`):** Click **Import All (2)** to import:
   - `Create Feature Spec` *(2-step pipeline)*
   - `Implement Feature & Update Release` *(4-step pipeline)*
3. Open your coding agent in `specx-brownfield-demo` connected to Redoxsoft MCP (`Settings -> Agent Connections`) and Slack MCP.

---

## 2. Ready-to-Use One-Line Demo Prompts

Pick **any one** of these one-line feature requests during Act 1. Each naturally triggers a **RESTful API addition/change** so `STD-REST` and `STD-API-DOCS` (`docs/API.md` auto-update) shine without you mentioning REST or docs in your prompt:

### Option A — Delete & Clear Completed Tasks *(Great fastest demo)*
```text
Run my feature idea through Create Feature Spec:
Let users delete individual tasks and clear all completed tasks in one click.
```
- **What to watch for:** Instead of inventing RPC verb URLs like `POST /api/tasks/clear-completed`, the agent follows `STD-REST` (`DELETE /api/tasks/:id` + `DELETE /api/tasks?status=done` returning `204 No Content`) and automatically documents both in **`docs/API.md`** (`STD-API-DOCS`).

### Option B — Task Comments Thread *(Great sub-resource REST demo)*
```text
Run my feature idea through Create Feature Spec:
Allow team members to post comments on a task and view its comment thread on the card.
```
- **What to watch for:** Models a clean REST sub-resource (`GET /api/tasks/:id/comments` -> `200` and `POST /api/tasks/:id/comments` -> `201` + `Location` header) and documents both in **`docs/API.md`**.

### Option C — Star / Pin Important Tasks *(Great partial-update REST demo)*
```text
Run my feature idea through Create Feature Spec:
Let users star important tasks so pinned tasks stay at the top of the board.
```
- **What to watch for:** Avoids RPC `/api/tasks/:id/star` and instead extends `PATCH /api/tasks/:id` (`{ "starred": boolean }`) + `GET /api/tasks` ordering, updating **`docs/API.md`** accordingly.

---

## 3. Live Demo Script (5–6 Minutes)

### Opening: Tour the Brownfield Baseline (45 seconds)

1. Show **PulseBoard** at `http://localhost:5188` and briefly open **`docs/API.md`** in the IDE to show the existing REST endpoints.
2. Switch to **SpecX** (`Brownfield Demo/Team Engineering Standards`) and highlight:
   - `STD-REST` (noun URLs only, proper `201`/`204` status codes — no verb paths)
   - `STD-API-DOCS` (*"Whenever any API changes, update `docs/API.md` in the repository"*)
   - `STD-FRONTEND-ARCH` & `STD-FRONTEND-UX` (`TaskApiClient`, modular components, `aria-label` + `data-testid`, `ErrorBanner`)

---

### Act 1: Guided Feature Spec Creation (1.5 minutes)

1. Show the **`Create Feature Spec`** pipeline in WorkX (2 readable steps).
2. Paste your chosen **One-Line Demo Prompt** (e.g., Option A) into the agent.
3. **Step 1 (`Inspect App & Ask Clarifying Questions`):** The agent inspects `server/` and `src/` and asks 2–3 focused questions. Reply in one sentence.
4. **Step 2 (`Create Feature Spec in SpecX`):** Open **`PulseBoard/Feature Specs/<Feature Name> - Feature Spec`** in SpecX and show its clean 3-part outline (`Feature Overview`, `Clarified Decisions`, `Requirement: ...`).

---

### Act 2: Standards-Driven Implementation & Proof (2.5 minutes)

1. Show **`Implement Feature & Update Release`** in WorkX (4 steps — point out that Step 3 is titled *Implement Code & Enforce Standards*, with no mention of `docs/API.md` in the user prompt!).
2. Run:

```text
Run Implement Feature & Update Release for "<Feature Name> - Feature Spec"
```

3. **Walk through the 3 proof points once complete:**
   - **Proof 1 — WorkX Run Logs:**
     - Click **Step 1** log -> show the **Standards Plan** (`STD-REST`, `STD-API-DOCS`, `STD-FRONTEND-ARCH`, `STD-FRONTEND-UX`, `STD-TESTING`).
     - Click **Step 3** log -> show the **Standards Verification Scorecard** with exact files, status codes, `docs/API.md` update, and test counts.
   - **Proof 2 — Working Dashboard (`http://localhost:5188`) & Repo Diff (`docs/API.md`):**
     - Try the new feature live on PulseBoard (backed by SQLite — survives server reloads!).
     - Show `git status` / `docs/API.md` diff: *"Notice our one-line prompt never mentioned documentation, yet `docs/API.md` was updated alongside the REST route because of `STD-API-DOCS` in SpecX!"*
   - **Proof 3 — Living Release Hub in SpecX (`PulseBoard/Release Notes/PulseBoard Release Notes`):**
     - Open **`PulseBoard/Release Notes/PulseBoard Release Notes`** in SpecX -> created automatically at workspace root under `PulseBoard/` with `v1.1.0 - <Feature Name>`, `What Shipped`, `Standards Verified`, and passing test counts!

---

### Act 3: Live Pipeline Customization — Add Slack Summary Step (1 minute)

1. Say: *"Now suppose engineering leadership wants a Slack summary posted automatically whenever a feature ships. We just add one plain-English step to the pipeline."*
2. In WorkX, edit **`Implement Feature & Update Release`** and append **Step 5**:
   - **Step Name:** `Send Implementation Summary on Slack`
   - **Instructions (copy-paste):**

```markdown
**Goal:** Post a concise implementation summary to Slack once release notes are updated.

**Instructions:**
Send a short message to `#engineering-releases` on Slack including:
- **Feature Shipped:** Title of the Feature Spec implemented
- **REST & UI Highlights:** Endpoints (`docs/API.md`) and dashboard components added or updated
- **Verification:** Passing `npm test` count and confirmation that `PulseBoard Release Notes` in SpecX was updated
```

3. Save (and optionally trigger on a follow-up prompt or step run to show all 5 steps in the run log + the Slack message!).

---

## 4. Resetting for Fresh Demo Runs (15 seconds)

### 1. Reset Codebase, `docs/API.md`, & SQLite Database

```bash
cd specx-brownfield-demo
npm run reset:demo
# (runs: git reset --hard origin/main && git clean -fd && rm -f data/*.db*)
```

### 2. Reset SpecX & WorkX Workspace

1. **SpecX:** Delete the top-level **`PulseBoard`** folder (`Brownfield Demo/` stays completely intact!).
2. **WorkX:** Remove Step 5 (`Send Implementation Summary on Slack`) from `Implement Feature & Update Release`.

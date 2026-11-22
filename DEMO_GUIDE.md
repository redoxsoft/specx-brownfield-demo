# SpecX + WorkX Brownfield Development Demo Guide

This runbook walks through a **5–7 minute live demo** showing how teams ship features in an existing ("brownfield") codebase predictably using:

- **SpecX** — structured Feature Specs, `Team Engineering Standards` (`STD-*`), living `API Reference`, and `Product Release Notes`
- **WorkX** — multi-step pipelines with clear run logs and instant workflow customization
- **Spec DB** — one-click `Brownfield Demo` starter collection

---

## 1. One-Time Setup

### A. Start the PulseBoard Demo Repo Locally

```bash
cd /home/dhaundiyal/src/specx-brownfield-demo
npm install
npm test
npm run dev
```

*(If cloning onto a fresh machine from git remote: `git clone <repo-url> specx-brownfield-demo && cd specx-brownfield-demo && npm install && npm run dev`.)*

Open **`http://localhost:5188`** to verify **PulseBoard by Acme Cloud**:
- Branded header (`Sprint 24 · Q4 Cloud Release`, live search, team avatars)
- 4 KPI cards (`Total Tasks`, `In Progress`, `Completed %`, `High Priority Open`)
- Rich task composer + status/category filter bar + 6 SQLite-seeded engineering tasks (`PLS-101`–`PLS-106`)
- Category Breakdown & Team Workload sidebar widgets + live `REST API · SQLite (1.0.0)` footer

### B. Import the `Brownfield Demo` Collection into Your Workspace

1. **In SpecX (`Explore -> Brownfield Demo`):** Click **Import All (4)** to import:
   - `Brownfield Feature Spec Template` *(Template)*
   - `Team Engineering Standards` *(Spec — rules `STD-REST` through `STD-TESTING`)*
   - `API Reference` *(Spec — pre-populated with existing REST endpoints)*
   - `Product Release Notes` *(Spec — pre-populated with `v1.0.0`)*
2. **In WorkX (`Explore -> Brownfield Demo`):** Click **Import All (2)** to import:
   - `Create Feature Spec` *(2-step pipeline)*
   - `Implement Feature & Update Release` *(4-step pipeline)*
3. **Save Baseline Versions in SpecX (for 2-click resets):**
   - Open `API Reference` -> **Versions** -> **Save Version** (`v1.0.0 Baseline`).
   - Open `Product Release Notes` -> **Versions** -> **Save Version** (`v1.0.0 Baseline`).
4. Open your coding agent in `/home/dhaundiyal/src/specx-brownfield-demo` connected to Redoxsoft MCP (`Settings -> Agent Connections`) and Slack MCP.

---

## 2. Ready-to-Use One-Line Demo Prompts

Pick **any one** of these one-line feature requests during Act 1. Each naturally triggers a **RESTful API addition/change** so `STD-REST` and `STD-API-DOCS` (`API Reference` auto-update) shine without you mentioning REST or docs in your prompt:

### Option A — Delete & Clear Completed Tasks *(Great fastest demo)*
```text
Run my feature idea through Create Feature Spec:
Let users delete individual tasks and clear all completed tasks in one click.
```
- **What to watch for:** Instead of inventing RPC verb URLs like `POST /api/tasks/clear-completed`, the agent follows `STD-REST` (`DELETE /api/tasks/:id` + `DELETE /api/tasks?status=done` returning `204 No Content`) and automatically adds them to **`API Reference`** (`STD-API-DOCS`).

### Option B — Task Comments Thread *(Great sub-resource REST demo)*
```text
Run my feature idea through Create Feature Spec:
Allow team members to post comments on a task and view its comment thread on the card.
```
- **What to watch for:** Models a clean REST sub-resource (`GET /api/tasks/:id/comments` -> `200` and `POST /api/tasks/:id/comments` -> `201` + `Location` header) and documents both in **`API Reference`**.

### Option C — Star / Pin Important Tasks *(Great partial-update REST demo)*
```text
Run my feature idea through Create Feature Spec:
Let users star important tasks so pinned tasks stay at the top of the board.
```
- **What to watch for:** Avoids RPC `/api/tasks/:id/star` and instead extends `PATCH /api/tasks/:id` (`{ "starred": boolean }`) + `GET /api/tasks` ordering, updating **`API Reference`** accordingly.

---

## 3. Live Demo Script (5–6 Minutes)

### Opening: Tour the Brownfield Baseline (45 seconds)

1. Show **PulseBoard** at `http://localhost:5188`.
2. Switch to **SpecX** and briefly show the 3 workspace docs:
   - **`Team Engineering Standards`:** Point out:
     - `STD-REST` (noun URLs only, proper `201`/`204` status codes — no verb paths)
     - `STD-API-DOCS` (*"Whenever any API changes, `API Reference` in SpecX must be updated"*)
     - `STD-FRONTEND-ARCH` & `STD-FRONTEND-UX` (`TaskApiClient`, modular components, `aria-label` + `data-testid`, `ErrorBanner`)
   - **`API Reference`:** Show it currently lists only the baseline endpoints (`GET /health`, `GET /tasks`, `GET /tasks/:id`, `POST /tasks`, `PATCH /tasks/:id`).
   - **`Product Release Notes`:** Show only `v1.0.0 - Initial PulseBoard Dashboard`.

---

### Act 1: Guided Feature Spec Creation (1.5 minutes)

1. Show the **`Create Feature Spec`** pipeline in WorkX (2 readable steps).
2. Paste your chosen **One-Line Demo Prompt** (e.g., Option A) into the agent.
3. **Step 1 (`Inspect App & Ask Clarifying Questions`):** The agent inspects `server/` and `src/` and asks 2–3 focused questions (e.g., confirmation prompt before clearing completed? who can delete?). Reply in one sentence.
4. **Step 2 (`Create Feature Spec in SpecX`):** Open the newly generated `<Feature Name> - Feature Spec` in SpecX and show its clean 3-part outline (`Feature Overview`, `Clarified Decisions`, `Requirement: ...`).

---

### Act 2: Standards-Driven Implementation & Proof (2.5 minutes)

1. Show **`Implement Feature & Update Release`** in WorkX (4 steps — point out that Step 3 is just titled *Implement Code & Enforce Standards*, with no hardcoded mention of `API Reference` in the user prompt!).
2. Run:

```text
Run Implement Feature & Update Release for "<Feature Name> - Feature Spec"
```

3. **Walk through the 3 proof points once complete:**
   - **Proof 1 — WorkX Run Logs:**
     - Click **Step 1** log -> show the **Standards Plan** (`STD-REST`, `STD-API-DOCS`, `STD-FRONTEND-ARCH`, `STD-FRONTEND-UX`, `STD-TESTING`).
     - Click **Step 3** log -> show the **Standards Verification Scorecard** with exact files, status codes, and test counts.
   - **Proof 2 — Working Dashboard (`http://localhost:5188`) & Frontend Standards:**
     - Try the new feature live on PulseBoard (backed by SQLite — survives server reloads!).
     - Optional quick peek at `src/components/` & `src/api/taskApi.ts`: point out zero `fetch()` in components, `aria-label` + `data-testid` attributes, and RESTful `TaskApiClient` calls.
   - **Proof 3 — SpecX Living Docs (`API Reference` & `Product Release Notes`):**
     - Open **`API Reference`** in SpecX -> *"Notice our one-line prompt never mentioned documentation, yet the new REST endpoint is already documented here because of `STD-API-DOCS`!"*
     - Open **`Product Release Notes`** in SpecX -> show `v1.1.0 - <Feature Name>` with `What Shipped`, `Standards Verified`, and test counts.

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
- **REST & UI Highlights:** Endpoints and dashboard components added or updated
- **Verification:** Passing `npm test` count and confirmation that `API Reference` and `Product Release Notes` in SpecX are up to date
```

3. Save (and optionally trigger on a follow-up prompt or step run to show all 5 steps in the run log + the Slack message!).

---

## 4. Resetting for Fresh Demo Runs (30 seconds)

### 1. Reset Codebase & SQLite Database to `v1.0.0`

```bash
cd /home/dhaundiyal/src/specx-brownfield-demo
npm run reset:demo
# (runs: git reset --hard v1.0.0 && git clean -fd && rm -f data/*.db*)
```

*(This restores source files to `v1.0.0`, removes untracked files, and deletes `data/pulseboard.db*` so `tsx watch` automatically recreates and re-seeds the 6 baseline tasks!)*

### 2. Reset SpecX & WorkX Workspace

1. **SpecX -> `Specs`:** Delete the generated `<Feature Name> - Feature Spec`.
2. **SpecX -> `API Reference`:** Click **Versions -> Restore** `v1.0.0 Baseline`.
3. **SpecX -> `Product Release Notes`:** Click **Versions -> Restore** `v1.0.0 Baseline`.
4. **WorkX -> `Implement Feature & Update Release`:** Remove Step 5 (`Send Implementation Summary on Slack`) so you can add it live in the next demo.

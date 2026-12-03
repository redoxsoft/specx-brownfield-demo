# SpecX Brownfield Demo Guide

A **7-minute** demo of how SpecX makes AI work on an existing codebase **consistent, reliable, and governed**:

- **Structured authoring:** a template decides what a feature spec must contain. The AI asks only about the gaps, and can't skip a required section.
- **Pipeline-based automation:** a pipeline turns the spec into working code. It follows the team's process step by step, and the team's rules (the **Engineering Playbook**) rule by rule.

By the end, the audience has seen two kinds of proof:

1. **The steps were followed.** The run in SpecX shows every step and what it produced.
2. **The rules were followed.** One step records a pass/fail check per Playbook rule, with evidence. You confirm two of them live.

**Repository:** [github.com/redoxsoft/specx-brownfield-demo](https://github.com/redoxsoft/specx-brownfield-demo)

---

## What's in the Brownfield Demo pack

| Item | Kind | What it is |
| --- | --- | --- |
| **Feature Spec** | Template | A lightweight PRD: Overview, User Stories with numbered Given/When/Then acceptance criteria, and Open Questions. Required and optional sections. |
| **Release Notes** | Template | Releases, newest first. Each release has What Shipped, API Changes (optional), and Checks. |
| **Engineering Playbook** | Spec | 10 short rules in 4 sections: **1. API**, **2. Backend**, **3. Frontend**, **4. Testing**. Each rule has a Rule, a Why, and a Check. |
| **Write Feature Spec** | Pipeline, 3 steps | Map the Gaps → Ask About the Gaps → Write and Check the Spec |
| **Build Feature** | Pipeline, 5 steps | Plan → Write Failing Tests → Build → Check Against the Playbook → Update Release Notes |

The template's structure:

```text
Overview                         required
├─ Summary                       required
├─ Problem                       required
└─ Out of Scope                  optional
User Stories                     required
└─ Story: {name}                 required, 1–5 stories
   ├─ Acceptance Criteria        required (AC-1.1, AC-1.2, … in Given/When/Then)
   ├─ UI Notes                   optional
   └─ Edge Cases                 optional
Open Questions                   required ("None" when everything is decided)
```

The Playbook at a glance:

| Section | Rules |
| --- | --- |
| 1. API | **API-1** Nouns in URLs, not verbs · **API-2** Status codes and response shape · **API-3** Document every API change in `docs/API.md` |
| 2. Backend | **BE-1** Controller → Service → Repository · **BE-2** Never hard-delete user data |
| 3. Frontend | **FE-1** All HTTP through the API client · **FE-2** Confirm destructive actions with `ConfirmDialog` · **FE-3** Label and tag every control |
| 4. Testing | **TEST-1** One test per acceptance criterion, named with its AC ID · **TEST-2** Test both layers |

The baseline code already shows API-1/2, BE-1, FE-1, and FE-3, so following them is about **consistency**. **API-3, BE-2, FE-2, and TEST-1 aren't visible anywhere in the code.** The agent can only learn them from the Playbook, which makes them the strongest proof.

Process tasks the pipeline does without being asked: it updates **`docs/API.md`** (rule API-3) and the product's **Release Notes** in SpecX, written from the Release Notes template (Step 5).

---

## 1. One-time setup

1. Clone and check the app:

   ```bash
   git clone https://github.com/redoxsoft/specx-brownfield-demo.git
   ```

   ```bash
   cd specx-brownfield-demo && npm install && npm test
   ```

   ```bash
   npm run dev
   ```

   Open `http://localhost:5188`. You should see **PulseBoard** with 6 seeded tasks (`PLS-101`–`PLS-106`). Note that there's no way to delete a task yet.
2. In SpecX, go to **Explore → Brownfield Demo** and import all 5 items.
3. Open your coding agent in `specx-brownfield-demo`, connected to SpecX (`/specx setup` once).

---

## 2. Demo prompts

| | Feature | Rules it exercises | Use it for |
| --- | --- | --- | --- |
| **A (recommended)** | *Let users delete a task and clear all completed tasks.* | All 10, including BE-2 (soft delete) and FE-2 (confirm dialog) | The core demo |
| B | *Let team members comment on a task and see the comments on the card.* | API-2 (`201` + `Location`), BE-1 (a new controller, service, and repository), API-3, TEST-1 | Extra time: showing the architecture |
| C | *Let users star tasks so starred tasks stay at the top.* | API-1 (`PATCH`, not `/star`), API-3, FE-3, TEST-1 | A quick backup |

---

## 3. Demo script (about 7 minutes)

### Opening (45 seconds)

1. Show PulseBoard: "an existing app, an existing codebase."
2. Open **Engineering Playbook** in SpecX. Point at the four sections and one rule's **Rule / Why / Check**. Then: "BE-2, FE-2, and TEST-1 aren't in the code anywhere. If the AI follows them, it's because it read this."

### Act 1: Structured authoring (2 minutes)

1. Open the **Feature Spec** template and show the required and optional sections and the `Story: {name}` pattern.
2. Run:

   ```text
   Run Write Feature Spec for: Let users delete a task and clear all completed tasks.
   ```

3. **Step 1 · Map the Gaps.** The run log shows a table with each template section marked Known, Assumed, or Missing. "The template decides what we need to know."
4. **Step 2 · Ask About the Gaps.** At most 5 questions, each tagged with the section it fills, each with a recommended option. Reply: `defaults, but clearing completed tasks should ask first`.
5. **Step 3 · Write and Check the Spec.** Open `PulseBoard/Feature Specs/<Feature Name> - Feature Spec`. Show:
   - every required section is filled, and optional ones appear only where you said yes;
   - the acceptance criteria are numbered `AC-1.1`, `AC-1.2`, …;
   - the step's pass/fail ready checks in the run.
6. *(If time allows)* In the spec, try to delete a story's **Acceptance Criteria** section. SpecX refuses, because the template requires it. "The structure isn't a suggestion."

### Act 2: Pipeline-based automation (3 minutes)

1. Open **Build Feature** and show 5 short steps. Point out that **Build** says "follow Playbook sections 1–3" and doesn't repeat the rules.
2. Run:

   ```text
   Run Build Feature for "<Feature Name> - Feature Spec"
   ```

3. While it runs, open the run in SpecX and watch the steps complete.
4. **Proof 1: the steps were followed.** In the run tree:
   - **Plan:** a table mapping AC → change → files → Playbook rules.
   - **Write Failing Tests:** test names start with `AC-1.1`, …, and `npm test` fails, as expected.
   - **Build:** the same tests now pass.
5. **Proof 2: the rules were followed.** Open **Check Against the Playbook**: one check per rule (`API-1` … `TEST-2`) with evidence. Confirm two live:

   ```bash
   git diff --stat
   ```

   `docs/API.md` changed, though nobody asked for it (API-3). If any check failed first and was then fixed, point it out: "the process caught what the AI missed." In rehearsal, Build skipped `docs/API.md` and the Check step caught it. Then click delete on a task in the UI: the confirm dialog appears (FE-2), and the task disappears but is only soft-deleted (BE-2).
6. **Release Notes.** Open `PulseBoard/Release Notes/PulseBoard Release Notes` in SpecX: `Release v1.1.0: <Feature Name>`, with What Shipped, API Changes, and Checks (the Playbook result and test count), in the shape the Release Notes template sets.

### Close (30 seconds)

"Same template, same questions. Same pipeline, same steps. Same Playbook, same checks. Every feature, every developer, every agent."

---

## 4. If you have more time

Use each of these on its own.

- **Architecture tour (BE-1), about 1 minute.** Use prompt B, or open the diff from A. Show a new method in each layer, from `repositories/` to `services/` to `controllers/`, and that the controller imports only the service. The `BE-1` check in the run says the same.
- **Template guardrails, about 1 minute.** Ask the agent: *"Add a Technical Design section to the feature spec."* SpecX refuses, because the template doesn't allow extra top-level sections.
- **Readiness gate, about 1 minute.** Add an item under **Open Questions** in the spec, then run Build Feature. Step 1 stops and lists the open question.
- **Change the process once, about 1 minute.** Edit **Build Feature** and add a 6th step, then run again to show all 6 steps in the run:

  ```markdown
  **Goal:** Post a short summary of the release to Slack.

  **Do:** Send a message to `#engineering-releases` with the feature name, the endpoints changed, the Playbook result, and the test count.

  **Done when:** the message is posted.

  **Record:** the message text.
  ```

  Or add a rule to the Playbook instead. The pipeline picks it up on the next run with no pipeline change.

---

## 5. Reset between runs

1. Reset the code and the database:

   ```bash
   npm run reset:demo
   ```

   This runs `git reset --hard origin/main && git clean -fd && rm -f data/*.db*`.
2. In SpecX, delete the `PulseBoard` folder. The imported `Brownfield Demo` items stay.
3. If you added a step to **Build Feature**, remove it.

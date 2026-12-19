# Repository Agent Rules (`AGENTS.md`)

> Always-on workspace rules for AI coding agents working in this repository (`merowech.github.io`).

## 1. Spec-Coding Workflow (Mandatory on Every Task)

1. **Read before acting**: Before planning or editing code, read [`spec.md`](spec.md), [`tasks.md`](tasks.md), and [`evidence.md`](evidence.md).
2. **Respect spec boundaries**: Stay strictly within `spec.md` (`## Goal`, `## Architecture / Schema`, `## Out of scope`, `## Acceptance`) and `tasks.md` (`## Not allowed`). Never silently add unrequested scope, dependencies, or architectural changes. If requirements or acceptance criteria change, update `spec.md` first (bump `Version`, update `Updated`, and append an entry to `## Changelog`).
3. **Synchronize `tasks.md` continuously**:
   - Mark the active task `in_progress` in both `## Status Summary` and the task detail section when starting it.
   - Mark it `done` (or `blocked`) when its verification `Run` command passes, updating `Files` if any paths changed.
4. **Record factual proof in `evidence.md`**:
   - After every test, audit, build, or invariant check, append a row to `## Recorded runs` with the exact date, task ID, command, observed metrics/counts, artifact paths, and status.
   - Check off `- [x]` items in `## Before merge` **only** after directly observing the verification command pass after your final edit. Never extrapolate, estimate, or invent metrics.
5. **Keep `README.md` synchronized after every prompt**: Review and update [`README.md`](../README.md) after every prompt/task so capabilities, commands, architecture, layout, and links stay accurate and consistent with the codebase.

## 2. Hard Repository Invariants

- **Containerized Build Toolchain (No Host Node Required)**: Node/npm run inside `node:22-alpine` (`development/Dockerfile`, `development/docker-compose.yml`). Never reintroduce `react-scripts` or unverified dependencies.
- **Root Static Sync Safety**: Compiled assets live at repository root for GitHub Pages (`index.html`, `assets/`, etc.), generated from `development/merowech/`. Any root cleanup/sync command **must** preserve `.git`, `.gitignore`, `.gitattributes`, `README.md`, `.agents/`, and `development/`. Keep [`development/create-static.bash`](../development/create-static.bash) in sync whenever new root documentation directories or files are added.
- **Self-Contained React Components**: Never reintroduce runtime `data.json` loading; store content directly in `development/merowech/src/components/`.
- **Copy, Positioning & Design Constraints**:
  - Keep `Senior Applied Scientist · Machine Learning & Data Science` as the primary masthead subtitle (`header.jsx`) and keep `Emphasis in ...` in Education (`resume.jsx`).
  - No em-dashes (`—`) in `.jsx` prose strings and no `founder` / `founded` / `founding` wording for Merowech Solutions.
  - Contact email is `udo@merowech-solutions.de`; omit phone numbers and downloadable PDF resumes; keep minimal monochrome styling (`#b83b2a` accent) without non-link underline highlights.
- **Privacy & 2-Page Print Budget**: Preserve anti-crawler settings in `index.html` and `robots.txt`, and keep `@media print` cleanly calibrated on 2 A4 pages.

## 3. Definition of Done

A task is complete **only when**:
1. Its verification `Run` command in `tasks.md` runs and passes after the final edit;
2. `tasks.md` status is updated in both `## Status Summary` and the task detail section;
3. `evidence.md` contains the recorded run and any newly satisfied `- [x]` checklist items;
4. `spec.md` remains consistent with the implementation; and
5. [`README.md`](../README.md) has been reviewed and updated to reflect any user-facing or workflow changes.

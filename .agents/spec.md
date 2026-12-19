# Spec: Dr. Udo Schlegel · Personal Website & CV (`merowech.github.io`)

- **Owner**: `Dr. Udo Schlegel (@merowech)`
- **Status**: Active
- **Version**: `v0.3`
- **Updated**: `2026-12-18`

---

## Context

- **Workspace**: GitHub Pages repository (`merowech.github.io`). Source code lives under `development/merowech/` (React 19 + Vite 6), while compiled static assets (`index.html`, `assets/`, `images/`, `favicon.ico`, `manifest.json`, `robots.txt`, `.nojekyll`, `udo-schlegel.bib`) are served from the repository root alongside [`README.md`](../README.md) and the `.agents/` spec-coding packet (`.agents/spec.md`, `.agents/tasks.md`, `.agents/evidence.md`, `.agents/AGENTS.md`).
- **Dependencies & Environment**: Containerized toolchain (`node:22-alpine` via `development/Dockerfile` and `development/docker-compose.yml` mapping `8089:3000` with `CHOKIDAR_USEPOLLING=true`); runtime dependencies `react@^19.0.0`, `react-dom@^19.0.0`; dev dependencies `vite@^6.0.0`, `@vitejs/plugin-react@^4.3.4`; root static deployment via `development/create-static.bash`.
- **Read-only / External Boundaries**: External repositories and project pages (`github.com/merowech`, `github.com/visual-xai-for-time-series`, `github.com/lmu-dbs/*`, `github.com/explainable-ecg-learning`, `merowech-solutions.de`, `dinmedia.de`, `sifo.de`, `kops.uni-konstanz.de`, `pypi.org/project/counterfactuals-for-time-series/`) are external links only. `development/favicon.old.ico` is kept untouched as a backup.

---

## Goal

Build and maintain a fast, zero-vulnerability, print-ready personal academic & industry CV webpage (`https://merowech.github.io/`):

1. **Dual Audience Positioning**: Primary masthead positioning as **Senior Applied Scientist · Machine Learning & Data Science**, backed by copy, projects, and skills that also resonate strongly with **AI Engineer** and **Forward Deployed Engineer** roles (open-source PyPI tooling, live streaming/inference pipelines, embedded customer PoCs).
2. **Minimal Resume Aesthetic**: Clean monochrome layout (`Source Sans 3` + `JetBrains Mono`) with a single restrained crimson accent (`#b83b2a`) and sparse italics (no non-link underline highlights).
3. **Self-Contained React Data**: Zero runtime `data.json` fetches; all CV, project, narrative, thesis, contact, and publication data live directly inside React components under `development/merowech/src/components/`.
4. **Interactive Modes & Searchable Publications**:
   - Work Experience toggle between `CV Bullets` and `Personal Story` (`2014 → Present` / `Present → 2014`, including `Beyond Tech` chapters).
   - Education toggle between `CV Overview` and `Thesis Details` (with dissertation, M.Sc., and B.Sc. links and highlights).
   - Searchable, expandable publication catalog (67 entries, 8 `selected` highlights shown by default) with per-row actions (`din`, `kops`, `site`, `arXiv`, `demo`, `code`, `scholar`, `bibtex` modal with clipboard copy).
5. **Calibrated 2-Page A4 Print Layout**: `@media print` renders a centered masthead + About + Work Experience on Page 1 and Projects & Consulting + Skills & Languages + Selected Publications + Education on Page 2, hiding interactive toggles, search toolbars, and chrome.
6. **Privacy & Anti-Crawler Protections**: No phone number or downloadable PDF resume, contact email set to `udo@merowech-solutions.de`, explicit crawler/AI-bot opt-outs in `robots.txt` and `noindex, nofollow, noarchive, nosnippet, noimageindex, noai, noimageai` + `tdm-reservation` meta tags in `index.html`.

---

## Architecture / Schema

- `development/merowech/index.html` — Document head, fonts, favicon, and privacy/anti-crawler meta tags (`robots`, `tdm-reservation`).
- `development/merowech/vite.config.js` — Vite 6 config (`port: 3000`, `usePolling: true`, outputs to `build/`).
- `development/merowech/src/App.jsx` & `development/merowech/src/App.css` — Page layout, design tokens, screen styles, and calibrated 2-page `@media print` rules.
- `development/merowech/src/components/`:
  - `header.jsx` — Sticky nav bar + masthead (portrait, name, `Senior Applied Scientist · Machine Learning & Data Science` subtitle, two-row profile links).
  - `about.jsx` — Personal intro paragraph and research-to-production career summary.
  - `resume.jsx` — `ExperienceSection` (`WORK_EXPERIENCE`, `PERSONAL_STORY_EXTRAS`), `SkillsSection` (`SKILL_GROUPS`), and `EducationSection` (`EDUCATION`).
  - `projects.jsx` — `Projects` (`PROJECTS`: Merowech Solutions, `@merowech` + `CFTS` PyPI/GitHub, VIKING & DIN SPEC 91517, Visual XAI for Time Series & Ph.D. dissertation).
  - `publications.jsx` — 67-item publication array (`PUBLICATIONS`), category/search filtering, highlight expansion, and BibTeX dialog (`ModalDialog` + `CopyButton`).
  - `contact.jsx`, `copyButton.jsx`, `icons.jsx`, `modalDialog.jsx` — Minimal footer/Impressum modal and shared UI primitives.
- `development/merowech/public/` — Static assets copied verbatim on build (`robots.txt`, `.nojekyll`, `favicon.ico`, `manifest.json`, `udo-schlegel.bib`, `images/udo-schlegel-k.jpg`).
- `development/create-static.bash` — Builds inside `merowech-site` Docker image and syncs `output/` to repository root while preserving `.git`, `.gitignore`, `.gitattributes`, `README.md`, `.agents`, and `development`.
- `.agents/` — Spec-coding packet containing `spec.md`, `tasks.md`, `evidence.md`, and `AGENTS.md`.

---

## Plan

1. **Spec Packet Bootstrap & Build Preservation (`T1`)**: Initialize `spec.md`, `tasks.md`, `evidence.md`, and `AGENTS.md` inside `.agents/`; update `development/create-static.bash` to preserve `.agents` during root sync; keep `README.md` synchronized.
2. **Baseline Verification & Static Sync (`T2`)**: Verify `bash -n development/create-static.bash`, zero npm vulnerabilities (`npm audit`), content/privacy/anti-crawler invariants, clean Vite production build (`npm run build`), and root sync preservation.
3. **Ongoing Maintenance (`T3`)**: Apply future CV, project, publication, styling, and dependency updates strictly via the spec-coding workflow (`spec.md` -> `tasks.md` -> code -> verify -> `evidence.md` -> `README.md`).

---

## Out of scope

- Runtime `data.json` loading or client-side fetching of CV content.
- Backend APIs, analytics/tracking scripts, CMS integrations, or contact forms.
- Phone number, street address beyond city/Impressum, or downloadable PDF resume attachment.
- Non-link underline highlight decorations inside CV prose.
- Legacy `react-scripts` / Create React App toolchain.

---

## Acceptance

- **AC-1 (Clean Production Build & Root Sync)**: `docker run --rm -v /Users/udo/git/merowech.github.io/development/merowech:/app -w /app node:22-alpine npm run build` exits `0`, outputs to `build/`, and root sync leaves compiled `index.html` and `assets/` alongside preserved root docs.
- **AC-2 (Zero Known Dependency Vulnerabilities)**: `npm audit` inside `development/merowech` reports `found 0 vulnerabilities`.
- **AC-3 (Copy & Privacy Invariants)**: Zero em-dashes (`—`), zero `founder`/`founded`/`founding` wording for Merowech Solutions, and zero `data.json` references under `development/merowech/src/components`.
- **AC-4 (Self-Contained Data Counts)**: `development/merowech/src/components/publications.jsx` contains `67` `"citeKey"` entries and `8` `"selected": true` highlights.
- **AC-5 (Crawler & TDM Opt-Out)**: Root `index.html` contains `noindex` meta robots directives and `robots.txt` explicitly blocks listed AI/scraper crawlers (`Disallow: /`).
- **AC-6 (Safe Deployment Script)**: `bash -n development/create-static.bash` exits `0`, and `development/create-static.bash` excludes `.agents`, `README.md`, `.git`, `.gitignore`, `.gitattributes`, and `development` from deletion.

---

## Evidence

See [`tasks.md`](tasks.md) for the ordered task packet and [`evidence.md`](evidence.md) for the pre-merge checklist, recorded runs, and reproducibility log.

---

## Changelog

- **v0.1 (`2026-12-18`)**: Initial baseline specification created for `merowech.github.io`, aligned with the Vite 6 + React 19 migration, dual Senior Applied Scientist / AI & FDE positioning, and root spec-coding workflow.
- **v0.2 (`2026-12-18`)**: Relocated spec-coding packet (`spec.md`, `tasks.md`, `evidence.md`, `AGENTS.md`) into `.agents/` and simplified `development/create-static.bash` to preserve `.agents`.
- **v0.3 (`2026-12-18`)**: Added two 2026 publications (`tavares2026explainable`, `rakuschek2026progressive`) to `publications.jsx` and `udo-schlegel.bib` (total `67` entries, `8` selected).

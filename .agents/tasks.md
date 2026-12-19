# Tasks: `merowech.github.io` Personal Website & CV

- **Spec**: [`spec.md`](spec.md) (`v0.3`)
- **Evidence**: [`evidence.md`](evidence.md)
- **Updated**: `2026-12-18`

## Status Summary

| ID | Task | Status | Depends on |
|---|---|---|---|
| `T1` | Bootstrap spec-coding packet in `.agents/` & preserve in build script | `done` | — |
| `T2` | Run baseline build, security audit, and invariant verification suite | `done` | `T1` |
| `T3` | Add 2026 publications (`tavares2026explainable`, `rakuschek2026progressive`) | `done` | `T2` |
| `T4` | Ongoing CV, project, publication, and 2-page print maintenance | `pending` | `T3` |

---

## T1: Bootstrap spec-coding packet in `.agents/` & preserve in build script
- **Status**: `done`
- **Depends on**: —
- **Files**: `.agents/spec.md`, `.agents/tasks.md`, `.agents/evidence.md`, `.agents/AGENTS.md`, `README.md`, `development/create-static.bash`
- **Done when**: All four spec-coding files exist inside `.agents/`, `README.md` documents the spec-coding workflow, and `development/create-static.bash` passes `bash -n` while excluding `.agents` from cleanup.
- **Run**: `bash -n development/create-static.bash && ls -1 .agents/spec.md .agents/tasks.md .agents/evidence.md .agents/AGENTS.md README.md`

## T2: Run baseline build, security audit, and invariant verification suite
- **Status**: `done`
- **Depends on**: `T1`
- **Files**: `development/merowech/src/components/*.jsx`, `development/merowech/package.json`, `index.html`, `robots.txt`, `assets/*`
- **Done when**: `npm audit` reports 0 vulnerabilities, prose/privacy `grep` checks pass, `vite build` succeeds cleanly in `node:22-alpine`, synced root keeps all spec-coding files intact, and results are logged in `evidence.md`.
- **Run**: `docker run --rm -v /Users/udo/git/merowech.github.io/development/merowech:/app -w /app node:22-alpine npm run build`

## T3: Add 2026 publications (`tavares2026explainable`, `rakuschek2026progressive`)
- **Status**: `done`
- **Depends on**: `T2`
- **Files**: `development/merowech/src/components/publications.jsx`, `development/merowech/public/udo-schlegel.bib`, `index.html`, `assets/*`, `udo-schlegel.bib`
- **Done when**: Both entries exist in `publications.jsx` (`67` total, `8` selected) and `udo-schlegel.bib`, invariant checks pass, production Vite build succeeds, and root static assets are synced.
- **Run**: `docker run --rm -v /Users/udo/git/merowech.github.io/development/merowech:/app -w /app node:22-alpine npm run build`

## T4: Ongoing CV, project, publication, and 2-page print maintenance
- **Status**: `pending`
- **Depends on**: `T3`
- **Files**: `development/merowech/src/components/*.jsx`, `development/merowech/src/App.css`, `.agents/spec.md`, `.agents/tasks.md`, `.agents/evidence.md`, `README.md`
- **Done when**: Requested updates follow `.agents/spec.md` -> `.agents/tasks.md` -> code edits -> verification + root sync -> `.agents/evidence.md` + `README.md` review.
- **Run**: `docker run --rm -v /Users/udo/git/merowech.github.io/development/merowech:/app -w /app node:22-alpine npm run build`

---

## Not allowed

- Do not reintroduce `react-scripts` / Create React App or vulnerable transitive build toolchains.
- Do not load CV, project, or publication data from runtime `data.json` files.
- Do not publish phone numbers, downloadable PDF resumes, or non-`udo@merowech-solutions.de` email addresses.
- Do not use em-dashes (`—`) in `.jsx` prose strings or add `founder` / `founded` / `founding` wording for Merowech Solutions.
- Do not remove `Senior Applied Scientist · Machine Learning & Data Science` from `header.jsx` or `Emphasis in ...` from `EDUCATION` in `resume.jsx`.
- Do not re-add non-link underline highlight classes (e.g., `.hl-u`).
- Do not delete `.agents/`, `README.md`, or `development/` during root static sync.
- Do not overflow the calibrated 2-page A4 `@media print` budget without adjusting print CSS cleanly.

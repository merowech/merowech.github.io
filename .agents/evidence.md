# Evidence: `merowech.github.io` Personal Website & CV

- **Spec**: [`spec.md`](spec.md) (`v0.3`)
- **Tasks**: [`tasks.md`](tasks.md)
- **Status**: Baseline verified
- **Updated**: `2026-12-18`

---

## Before merge

### Build & Root Deployment (`AC-1`, `AC-6`)
- [x] `bash -n development/create-static.bash` exits `0` and excludes `.agents`, `README.md`, and `development`
- [x] `npm run build` in `node:22-alpine` exits `0` and generates `index.html` + `assets/*`
- [x] Root static sync completes cleanly without deleting `.agents/` or `README.md`

### Security Audit (`AC-2`)
- [x] `npm audit` in `development/merowech` exits `0` with `0 vulnerabilities`

### Content, Privacy & Anti-Crawler Invariants (`AC-3`, `AC-4`, `AC-5`)
- [x] Zero em-dashes (`—`), zero `founder`/`founded`/`founding` strings, and zero `data.json` references under `development/merowech/src/components`
- [x] `publications.jsx` contains `67` `"citeKey"` entries and `8` `"selected": true` highlights
- [x] Root `index.html` includes `noindex` robots directive and `robots.txt` contains `Disallow: /` rules

---

## Recorded runs

| Date | Task | Command | Result / Key Metrics | Artifacts | Status |
|---|---|---|---|---|---|
| `2026-12-18` | `Spec Init` | Spec packet creation (`spec.md`, `tasks.md`, `evidence.md`, `AGENTS.md`) | Initialized baseline spec, tasks, evidence log, and repo invariants | [`spec.md`](spec.md), [`tasks.md`](tasks.md), [`AGENTS.md`](AGENTS.md) | `done` |
| `2026-12-18` | `T1` | `bash -n development/create-static.bash && ls -1 spec.md tasks.md evidence.md AGENTS.md README.md` | Exit `0`; initial root docs verified and excluded in build script | [`development/create-static.bash`](../development/create-static.bash) | `done` |
| `2026-12-18` | `T2` | `grep -rn -i -E "—\|founder\|founded\|founding\|data\.json" development/merowech/src/components` | Exit `1` (`0` forbidden matches across `src/components`) | `development/merowech/src/components/` | `done` |
| `2026-12-18` | `T2` | `grep -c '"citeKey":' ... && grep -c '"selected": true' ... && grep -n "noindex" index.html && grep -c "^Disallow: /" robots.txt` | `65` publications, `8` selected highlights, `noindex` meta on lines `11` & `15`, `9` `Disallow: /` lines | [`publications.jsx`](../development/merowech/src/components/publications.jsx), [`index.html`](../index.html), [`robots.txt`](../robots.txt) | `done` |
| `2026-12-18` | `T2` | `docker run --rm -v /Users/udo/git/merowech.github.io/development/merowech:/app -w /app node:22-alpine npm audit` | `found 0 vulnerabilities` | [`package-lock.json`](../development/merowech/package-lock.json) | `done` |
| `2026-12-18` | `T2` | `docker run --rm ... node:22-alpine npm run build` + root static sync | `39 modules transformed`, `✓ built in 885ms` (`index.html` `3.14 kB`, JS `332.46 kB`, CSS `19.04 kB`); root sync kept docs intact | [`index.html`](../index.html), [`assets/`](../assets/) | `done` |
| `2026-12-18` | `T1` | `bash -n development/create-static.bash && ls -1 .agents/spec.md .agents/tasks.md .agents/evidence.md .agents/AGENTS.md README.md` | Exit `0`; relocated packet to `.agents/` and simplified build script to `! -name '.agents'` | [`.agents/`](./), [`create-static.bash`](../development/create-static.bash) | `done` |
| `2026-12-18` | `T3` | `grep -rn -i -E "—\|founder\|founded\|founding\|data\.json" development/merowech/src/components` | Exit `1` (`0` forbidden matches across `src/components`) | `development/merowech/src/components/` | `done` |
| `2026-12-18` | `T3` | `grep -c '"citeKey":' ... && grep -c '"selected": true' ... && grep -c '^@' development/merowech/public/udo-schlegel.bib` | `67` entries in `publications.jsx`, `8` selected highlights, `67` entries in `udo-schlegel.bib` | [`publications.jsx`](../development/merowech/src/components/publications.jsx), [`udo-schlegel.bib`](../development/merowech/public/udo-schlegel.bib) | `done` |
| `2026-12-18` | `T3` | `docker run --rm ... node:22-alpine npm run build` + root static sync | `39 modules transformed`, `✓ built in 616ms` (`index.html` `3.14 kB`, JS `334.02 kB`, CSS `19.04 kB`); `.agents/` & `README.md` intact | [`index.html`](../index.html), [`assets/`](../assets/), [`udo-schlegel.bib`](../udo-schlegel.bib) | `done` |

---

## Rollout & Reproducibility

### Setup & Configuration
- **Local dev server (hot reload on port `8089`)**:
  ```bash
  cd development
  docker compose up
  ```
- **Production build & GitHub Pages root sync**:
  ```bash
  ./development/create-static.bash
  ```
- **One-off containerized Vite build (when Docker build image isn't needed)**:
  ```bash
  docker run --rm -v /Users/udo/git/merowech.github.io/development/merowech:/app -w /app node:22-alpine npm run build
  ```

### Reset / Rollback
- Re-sync compiled root files cleanly from `development/merowech/` using `./development/create-static.bash` (preserves `.git`, `.gitignore`, `.gitattributes`, `README.md`, `.agents/`, and `development/`).
- Revert accidental root static overwrites with `git checkout -- index.html assets/`.

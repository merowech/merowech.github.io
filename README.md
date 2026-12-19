# Dr. Udo Schlegel · Personal Website & CV

**Live site:** https://merowech.github.io/

Personal webpage, interactive CV, and searchable publication list for **Dr. Udo Schlegel** (Senior Applied Scientist · PostDoc at LMU Munich & MCML · Independent AI Consultant).

## Links

- **Website:** https://merowech.github.io/
- **Consulting:** https://merowech-solutions.de/
- **Google Scholar:** https://scholar.google.com/citations?user=OmfaIuYAAAAJ
- **GitHub:** https://github.com/merowech
- **Visual XAI for Time Series:** https://github.com/visual-xai-for-time-series
- **LinkedIn:** https://www.linkedin.com/in/udo-schlegel/

## Development & Build

The React 19 + Vite 6 source lives in `development/merowech/`, running on `node:22-alpine` with compiled static output served from the repository root via GitHub Pages.

```bash
# Run local dev server with hot reload (http://localhost:8089)
cd development
docker compose up

# Build production bundle and sync to repository root
./create-static.bash
```

## Spec-Coding Workflow

This repository uses a spec-driven development packet inside `.agents/` (preserved automatically by `development/create-static.bash`):

- [`.agents/spec.md`](.agents/spec.md) — Architecture, goals, non-goals, and acceptance criteria
- [`.agents/tasks.md`](.agents/tasks.md) — Ordered task status tracker and repository invariants
- [`.agents/evidence.md`](.agents/evidence.md) — Pre-merge checklist, verified run log, and rollback notes
- [`.agents/AGENTS.md`](.agents/AGENTS.md) — Always-on agent workflow and invariant rules

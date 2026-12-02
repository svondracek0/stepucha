# Agent Instructions – Stepucha (Wedding Web App)

> This is the **single source of truth** for AI agent instructions.
> Root `AGENTS.md` and `CLAUDE.md` are symlinks to this file – edit only here.

## Project overview

- Wedding web app (info, schedule, RSVP, gallery, …).
- Monorepo layout:
  - `frontend/` – React 19 + TypeScript + Vite
  - `docs/` – project documentation (detailed instructions per area)
    - `docs/frontend/` – **frontend architecture, design system, conventions**
  - `backend/` – planned, not yet created
- Agent customizations live in `.agents/` (rules + skills).

## Where to find detailed instructions

This file holds only cross-cutting rules. Area-specific details live in `docs/`:

| Area | Read before working on it |
| ---- | ------------------------- |
| Frontend | [`docs/frontend/README.md`](../docs/frontend/README.md) → architecture, design system, conventions |
| Environments & CI | [`docs/environments.md`](../docs/environments.md) → `develop` (dev) / `main` (prod) Vercel & CI workflow |

Wedding content (names, date, venue, schedule) lives in
`frontend/src/content/wedding.ts` – never hard-code it in components.

## Commands

Run from `frontend/`:

| Task          | Command             |
| ------------- | ------------------- |
| Install deps  | `npm install`       |
| Dev server    | `npm run dev`       |
| Prod build    | `npm run build`     |
| Dev build     | `npm run build:dev` |
| Lint          | `npm run lint`      |

> `frontend/.npmrc` sets `legacy-peer-deps=true` to work around an npm 10.8
> peer-resolution crash. Do not remove it.

## Core principles

- TypeScript everywhere; vanilla CSS with design tokens; no Tailwind unless agreed.
- Theme: **80s × nature × cycling** wedding – see `docs/frontend/design-system.md`.
- Mobile-first – most guests will open the site on a phone.
- Semantic HTML, one `<h1>` per page, unique `id`s on interactive elements.

Full rules: `docs/frontend/conventions.md`.

## Workflow rules

- Read the relevant `docs/<area>/` files before making changes there.
- Verify changes with `npm run build` before finishing a task.
- Don't commit secrets; use `.env` (git-ignored) and document keys in
  `.env.example`.
- Keep docs in sync: update `docs/<area>/` when structure, design or
  conventions change; update this file only for cross-cutting rules.

## Skills

Project skills live in `.agents/skills/<skill-name>/SKILL.md`.
See `.agents/skills/README.md` for how to add or install them.

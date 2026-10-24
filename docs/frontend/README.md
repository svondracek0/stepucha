# Frontend Documentation

Detailed instructions for working on `frontend/` (React 19 + TypeScript + Vite).
Agents and humans should read the relevant file **before** changing frontend code.

| File | What's inside |
| ---- | ------------- |
| [architecture.md](./architecture.md) | Folder layout, page composition, content file, hooks |
| [design-system.md](./design-system.md) | Theme (80s × nature × cycling), palette, fonts, motifs, motion |
| [conventions.md](./conventions.md) | Coding rules for components, CSS, a11y, testing ids |

## Quick start

```bash
cd frontend
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build (run before finishing a task)
npm run lint     # oxlint
```

> `frontend/.npmrc` sets `legacy-peer-deps=true` (npm 10.8 peer-resolution
> crash workaround). Do not remove it.

## Editing wedding content

All texts, names, date, venue, schedule and RSVP settings live in **one file**:
[`frontend/src/content/wedding.ts`](../../frontend/src/content/wedding.ts).
Change data there – components should never hard-code wedding details.

## Status

- ✅ Single landing page: Hero, Countdown, Story, Route (schedule), Venue, RSVP, Footer
- ⏳ RSVP form is **frontend-only** – submission is not sent anywhere until the
  backend exists (see `TODO(backend)` in `sections/Rsvp/Rsvp.tsx`).
- ⏳ Content is sample data – replace in `content/wedding.ts`.

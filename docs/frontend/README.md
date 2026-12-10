# Frontend Documentation

Detailed instructions for working on `frontend/` (React 19 + TypeScript + Vite).
Agents and humans should read the relevant file **before** changing frontend code.

| File | What's inside |
| ---- | ------------- |
| [architecture.md](./architecture.md) | Folder layout, page composition, content file, hooks |
| [design-system.md](./design-system.md) | Theme (80s × nature × cycling), palette, fonts, motifs, motion |
| [conventions.md](./conventions.md) | Coding rules for components, CSS, a11y, testing ids |
| [rsvp-google-form.md](./rsvp-google-form.md) | RSVP Google Form creation script & embed configuration |
| [../environments.md](../environments.md) | `develop` (dev) / `main` (prod) Vercel setup, env vars & CI |

## Quick start

```bash
cd frontend
npm install
npm run dev        # http://localhost:5173 (dev environment)
npm run build      # type-check + production build (run before finishing a task)
npm run build:dev  # type-check + dev preview build (noindex, DEV badge)
npm run lint       # oxlint
```

> `frontend/.npmrc` sets `legacy-peer-deps=true` (npm 10.8 peer-resolution
> crash workaround). Do not remove it.

## Editing wedding content

All texts, names, date, venue, schedule and RSVP settings live in **one file**:
[`frontend/src/content/wedding.ts`](../../frontend/src/content/wedding.ts).
Change data there – components should never hard-code wedding details.

## Status

- ✅ Minimal landing page (`main`): Hero (crest + date + venue), Venue (address + Google Maps link), Practical info (transport, food, accommodation, gifts, RSVP and Friday prep), RSVP (embedded Google Form), Footer.
- ✅ RSVP section embeds a Google Form via `rsvp.googleFormUrl` / `VITE_RSVP_GOOGLE_FORM_URL` (see [rsvp-google-form.md](./rsvp-google-form.md)).

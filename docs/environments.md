# Environments & Deployment (`dev` / `prod`)

The repository uses a two-branch setup mirrored to two Vercel environments inside a **single Vercel project** (`stepucha`).

## Branch → Environment mapping

| Branch | Environment | Vercel Target | Public URL | Search indexing |
| ------ | ----------- | ------------- | ---------- | --------------- |
| `develop` | `dev` | Preview | Branch domain (e.g. `dev.<your-domain>` or `stepucha-git-develop-….vercel.app`) | Blocked (`noindex, nofollow` + `robots.txt` + Vercel `X-Robots-Tag`) |
| `main` | `prod` | Production | `https://stepucha.vercel.app` (or custom prod domain) | Allowed |

## Git workflow

1. Do all new work on `develop` (or short-lived feature branches merged into `develop` via PR).
2. Pushing to `develop` triggers GitHub Actions CI (`.github/workflows/ci.yml`) and automatically deploys the `dev` environment on Vercel.
3. Verify changes on the `dev` URL (visuals, mobile layout, test RSVP form).
4. Open a Pull Request from `develop` → `main` to release to production.
5. Merging into `main` triggers CI and automatically deploys `prod` on Vercel.

## Environment variables & detection

All frontend env vars are read in one place: [`frontend/src/config/env.ts`](../frontend/src/config/env.ts).

| Variable | Required | Dev (Preview) | Prod (Production) | Purpose |
| -------- | -------- | ------------- | ----------------- | ------- |
| `VITE_APP_ENV` | Optional | `dev` | `prod` | Explicit environment flag. Auto-detected from Vercel's `VERCEL_ENV` (`preview` → `dev`, `production` → `prod`) or Vite `mode` when omitted. |
| `VITE_SUPABASE_URL` | Optional | `https://dlexwyhyiruppuqwisky.supabase.co` | `https://dlexwyhyiruppuqwisky.supabase.co` | Public Supabase project URL (defaults to Stepucha's Supabase project when omitted). |
| `VITE_SUPABASE_ANON_KEY` | Yes (for RSVP) | Supabase Publishable/Anon key | Supabase Publishable/Anon key | Public browser key paired with INSERT-only RLS on `public.rsvp_responses_dev` (dev) and `public.rsvp_responses_prod` (prod). |

### Dev-only safeguards (automatic in `vite.config.ts`)

When the resolved environment is `dev`:

- **Robots meta**: `<meta name="robots" content="noindex, nofollow" />` is injected into `<head>`.
- **`robots.txt`**: `Disallow: /` is emitted into `dist/robots.txt` for dev builds (omitted on prod builds).
- **Page title**: Prefixed with `[DEV] ` so open browser tabs are easy to tell apart.
- **UI badge**: [`EnvBadge`](../frontend/src/components/EnvBadge/EnvBadge.tsx) renders a subtle, dismissible `DEV · develop` pill in the bottom-right corner (`null` on `prod`).

## One-time Vercel dashboard setup

1. **Confirm Git integration** (*Project Settings → Git*):
   - Production Branch is set to `main`.
   - Root Directory is set to `frontend`.
2. **Assign a stable URL for `develop`** (*Project Settings → Domains*):
   - Every push to `develop` automatically updates Vercel's branch URL (`https://stepucha-git-develop-<scope>.vercel.app`).
   - Optionally add a custom subdomain (e.g. `dev.stepucha.cz`) and assign its **Git Branch** to `develop` so guests/testers have a clean permanent dev URL.
3. **Configure separate Environment Variables** (*Project Settings → Environment Variables*):
   - `VITE_APP_ENV`:
     - **Production**: `prod`
     - **Preview** (or branch `develop`): `dev`
   - `VITE_SUPABASE_URL`: `https://dlexwyhyiruppuqwisky.supabase.co`
   - `VITE_SUPABASE_ANON_KEY`: your Supabase Publishable / Anon key (safe for browser use with INSERT-only RLS; never store `SUPABASE_PASSWORD` in `VITE_*` variables)
4. **Optional GitHub branch protection** (*GitHub Repo Settings → Branches*):
   - Protect `main` so changes must go through a PR from `develop` and pass the `Frontend (lint, typecheck, dev & prod build)` CI check.

## Testing both modes locally

Run from `frontend/`:

```bash
npm run dev                     # Local dev server (appEnv = "dev", DEV badge visible)
npm run build:dev && npm run preview  # Built dev bundle (noindex, robots.txt, [DEV] title & badge)
npm run build && npm run preview      # Built prod bundle (clean title, no DEV badge, no disallow robots.txt)
```

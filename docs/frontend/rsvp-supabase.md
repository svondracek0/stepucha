# RSVP Supabase Setup

The `#rsvp` section ([`Rsvp.tsx`](../../frontend/src/sections/Rsvp/Rsvp.tsx)) renders a native Czech RSVP form styled to match the wedding site and submits directly to Supabase (`https://dlexwyhyiruppuqwisky.supabase.co`) via [`supabaseRsvp.ts`](../../frontend/src/lib/supabaseRsvp.ts).

## Security model (INSERT-only RLS)

- **`SUPABASE_PASSWORD`** is the PostgreSQL admin password. It is stored only in root `.env` (git-ignored) for running local SQL migrations via `psql` — **never** prefix it with `VITE_` or bundle it into frontend code.
- **`VITE_SUPABASE_ANON_KEY`** is the public Supabase Publishable / Anon API key used by the browser.
- Row Level Security (RLS) on `public.rsvp_responses_dev` and `public.rsvp_responses_prod` allows `anon` visitors to **`INSERT` only** (`Prefer: return=minimal`). Guests cannot `SELECT`, `UPDATE`, or `DELETE` other guests' submissions.

## 1. Apply the database migrations

The SQL schema and RLS policies live in [`supabase/migrations/001_create_rsvp_responses.sql`](../../supabase/migrations/001_create_rsvp_responses.sql) and [`supabase/migrations/002_split_contact_email_phone.sql`](../../supabase/migrations/002_split_contact_email_phone.sql).

### Option A – CLI via `psql` (recommended)

1. Copy `.env.example` to `.env` in the repository root and set `SUPABASE_PASSWORD=...` (your Supabase database password).
2. Run (applies all `supabase/migrations/*.sql` in order):

```bash
./scripts/supabase/apply-migration.sh
```

> Tip: The script defaults to the IPv4-compatible Supabase Session Pooler (`aws-1-eu-west-2.pooler.supabase.com`). To use a different host or direct connection URI, set `SUPABASE_DB_URL` in root `.env` and run the same script.

### Option B – Supabase SQL Editor

Paste [`supabase/migrations/001_create_rsvp_responses.sql`](../../supabase/migrations/001_create_rsvp_responses.sql) and [`supabase/migrations/002_split_contact_email_phone.sql`](../../supabase/migrations/002_split_contact_email_phone.sql) into **Supabase Dashboard → SQL Editor** and click **Run**.

## 2. Configure the frontend API key

1. Open **Supabase Dashboard → Project Settings → API Keys** and copy the public **Publishable** (`sb_publishable_…`) or **Anon** (`eyJ…`) key.
2. Add it to `frontend/.env` for local testing:

```env
VITE_SUPABASE_URL=https://dlexwyhyiruppuqwisky.supabase.co
VITE_SUPABASE_ANON_KEY=<your-publishable-or-anon-key>
```

3. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in **Vercel → Project Settings → Environment Variables** for both Preview (`develop`) and Production (`main`).

> Note: Submissions automatically route to `public.rsvp_responses_dev` when `VITE_APP_ENV=dev` (local dev & `develop` preview) and to `public.rsvp_responses_prod` in production (`main`), keeping test rows completely separated from real guest RSVPs.

## 3. Stored fields (`public.rsvp_responses_dev` & `public.rsvp_responses_prod`)

| Column | Type | Required | Meaning |
| ------ | ---- | -------- | ------- |
| `id` | `uuid` | Auto | Primary key (`gen_random_uuid()`) |
| `created_at` | `timestamptz` | Auto | Submission timestamp |
| `attending` | `boolean` | Yes | `true` = Dorazím, `false` = Bohužel nedorazím |
| `full_name` | `text` | Yes | Jméno a příjmení (+ případný doprovod) |
| `email` | `text` | Yes | E-mail |
| `phone` | `text` | Yes | Telefon (WhatsApp) |
| `contact` | `text` | Auto | Kombinovaný kontakt (`email · phone`) pro zpětnou kompatibilitu |
| `guests_count` | `integer` (`0`–`20`) | When attending | Počet dalších hostů |
| `coming_day_before` | `text` | When attending | `yes_friday` / `no_saturday` / `undecided` (pátek 4. 6. 2027) |
| `accommodation` | `text` | When attending | `jalovec_cabin` / `jalovec_tent_camper` / `own_accommodation` / `undecided` |
| `common_bus` | `text` | When attending | `both_ways` / `to_ceremony` / `from_ceremony` / `own_transport` / `other` |
| `common_bus_note` | `text` | No | Poznámka k dopravě |
| `special_diets` | `text[]` | No | `none`, `vegetarian`, `vegan`, `gluten_free`, `lactose_free` |
| `special_diets_other` | `text` | No | Jiné alergie / upřesnění porcí |
| `special_requirements` | `text` | No | Speciální požadavky nebo vzkaz |

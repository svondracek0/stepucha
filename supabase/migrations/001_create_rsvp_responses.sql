-- Migration: Create dev and prod wedding RSVP response tables with INSERT-only Row Level Security
-- Project: Stepucha (Barbora & Štěpán · 4.–5. 6. 2027 · Turistické středisko Jalovec)
--
-- Tables:
--   - public.rsvp_responses_dev  (local development & Vercel preview / develop branch)
--   - public.rsvp_responses_prod (production / main branch)
--
-- Safe for direct browser submissions via Supabase Publishable / Anon key:
--   - Anonymous visitors can INSERT new RSVP rows only.
--   - Anonymous visitors CANNOT SELECT, UPDATE, or DELETE any rows.
--   - View/export responses in the Supabase Dashboard (Table Editor) or via psql.

-- ============================================================================
-- 1. Development table: public.rsvp_responses_dev
-- ============================================================================
create table if not exists public.rsvp_responses_dev (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),

  -- Core attendance & identity
  attending boolean not null default true,
  full_name text not null check (char_length(trim(full_name)) between 1 and 200),
  contact text not null check (char_length(trim(contact)) between 1 and 200),

  -- Attendance logistics (required when attending = true)
  guests_count integer not null default 0 check (guests_count between 0 and 20),
  coming_day_before text check (
    coming_day_before is null
    or coming_day_before in ('yes_friday', 'no_saturday', 'undecided')
  ),
  accommodation text check (
    accommodation is null
    or accommodation in ('jalovec_cabin', 'jalovec_tent_camper', 'own_accommodation', 'undecided')
  ),
  common_bus text check (
    common_bus is null
    or common_bus in ('both_ways', 'to_ceremony', 'from_ceremony', 'own_transport', 'other')
  ),
  common_bus_note text check (common_bus_note is null or char_length(common_bus_note) <= 300),

  -- Dietary restrictions & free-text notes
  special_diets text[] not null default '{}',
  special_diets_other text check (special_diets_other is null or char_length(special_diets_other) <= 300),
  special_requirements text check (special_requirements is null or char_length(special_requirements) <= 1000)
);

alter table public.rsvp_responses_dev
  drop constraint if exists rsvp_responses_dev_attending_fields_check;

alter table public.rsvp_responses_dev
  add constraint rsvp_responses_dev_attending_fields_check check (
    attending = false
    or (
      coming_day_before is not null
      and accommodation is not null
      and common_bus is not null
    )
  );

create index if not exists rsvp_responses_dev_created_idx
  on public.rsvp_responses_dev (created_at desc);

alter table public.rsvp_responses_dev enable row level security;

revoke all on table public.rsvp_responses_dev from anon, authenticated;
grant insert on table public.rsvp_responses_dev to anon, authenticated;

drop policy if exists "Allow public RSVP submissions (dev)" on public.rsvp_responses_dev;
create policy "Allow public RSVP submissions (dev)"
  on public.rsvp_responses_dev
  for insert
  to anon, authenticated
  with check (
    char_length(trim(full_name)) between 1 and 200
    and char_length(trim(contact)) between 1 and 200
    and guests_count between 0 and 20
  );

-- ============================================================================
-- 2. Production table: public.rsvp_responses_prod
-- ============================================================================
create table if not exists public.rsvp_responses_prod (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),

  -- Core attendance & identity
  attending boolean not null default true,
  full_name text not null check (char_length(trim(full_name)) between 1 and 200),
  contact text not null check (char_length(trim(contact)) between 1 and 200),

  -- Attendance logistics (required when attending = true)
  guests_count integer not null default 0 check (guests_count between 0 and 20),
  coming_day_before text check (
    coming_day_before is null
    or coming_day_before in ('yes_friday', 'no_saturday', 'undecided')
  ),
  accommodation text check (
    accommodation is null
    or accommodation in ('jalovec_cabin', 'jalovec_tent_camper', 'own_accommodation', 'undecided')
  ),
  common_bus text check (
    common_bus is null
    or common_bus in ('both_ways', 'to_ceremony', 'from_ceremony', 'own_transport', 'other')
  ),
  common_bus_note text check (common_bus_note is null or char_length(common_bus_note) <= 300),

  -- Dietary restrictions & free-text notes
  special_diets text[] not null default '{}',
  special_diets_other text check (special_diets_other is null or char_length(special_diets_other) <= 300),
  special_requirements text check (special_requirements is null or char_length(special_requirements) <= 1000)
);

alter table public.rsvp_responses_prod
  drop constraint if exists rsvp_responses_prod_attending_fields_check;

alter table public.rsvp_responses_prod
  add constraint rsvp_responses_prod_attending_fields_check check (
    attending = false
    or (
      coming_day_before is not null
      and accommodation is not null
      and common_bus is not null
    )
  );

create index if not exists rsvp_responses_prod_created_idx
  on public.rsvp_responses_prod (created_at desc);

alter table public.rsvp_responses_prod enable row level security;

revoke all on table public.rsvp_responses_prod from anon, authenticated;
grant insert on table public.rsvp_responses_prod to anon, authenticated;

drop policy if exists "Allow public RSVP submissions (prod)" on public.rsvp_responses_prod;
create policy "Allow public RSVP submissions (prod)"
  on public.rsvp_responses_prod
  for insert
  to anon, authenticated
  with check (
    char_length(trim(full_name)) between 1 and 200
    and char_length(trim(contact)) between 1 and 200
    and guests_count between 0 and 20
  );

-- Refresh PostgREST schema cache so the REST API exposes both tables immediately
notify pgrst, 'reload schema';

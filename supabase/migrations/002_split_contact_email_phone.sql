-- Migration: Split RSVP contact into dedicated email and phone columns
-- Keeps `contact` populated for backwards compatibility while storing structured `email` and `phone`.

-- 1. Development table: public.rsvp_responses_dev
alter table public.rsvp_responses_dev
  add column if not exists email text check (email is null or char_length(trim(email)) between 1 and 200),
  add column if not exists phone text check (phone is null or char_length(trim(phone)) between 1 and 50);

drop policy if exists "Allow public RSVP submissions (dev)" on public.rsvp_responses_dev;
create policy "Allow public RSVP submissions (dev)"
  on public.rsvp_responses_dev
  for insert
  to anon, authenticated
  with check (
    char_length(trim(full_name)) between 1 and 200
    and char_length(trim(contact)) between 1 and 200
    and (email is null or char_length(trim(email)) between 1 and 200)
    and (phone is null or char_length(trim(phone)) between 1 and 50)
    and guests_count between 0 and 20
  );

-- 2. Production table: public.rsvp_responses_prod
alter table public.rsvp_responses_prod
  add column if not exists email text check (email is null or char_length(trim(email)) between 1 and 200),
  add column if not exists phone text check (phone is null or char_length(trim(phone)) between 1 and 50);

drop policy if exists "Allow public RSVP submissions (prod)" on public.rsvp_responses_prod;
create policy "Allow public RSVP submissions (prod)"
  on public.rsvp_responses_prod
  for insert
  to anon, authenticated
  with check (
    char_length(trim(full_name)) between 1 and 200
    and char_length(trim(contact)) between 1 and 200
    and (email is null or char_length(trim(email)) between 1 and 200)
    and (phone is null or char_length(trim(phone)) between 1 and 50)
    and guests_count between 0 and 20
  );

notify pgrst, 'reload schema';

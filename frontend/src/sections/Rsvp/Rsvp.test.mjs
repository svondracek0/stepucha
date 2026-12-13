import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';

const dir = new URL('.', import.meta.url);
const rsvpComponent = readFileSync(new URL('Rsvp.tsx', dir), 'utf8');
const rsvpClient = readFileSync(new URL('../../lib/supabaseRsvp.ts', dir), 'utf8');
const envConfig = readFileSync(new URL('../../config/env.ts', dir), 'utf8');
const migrationUrl = new URL('../../../../supabase/migrations/001_create_rsvp_responses.sql', dir);
const migrationSql = readFileSync(migrationUrl, 'utf8');
const splitContactMigrationUrl = new URL('../../../../supabase/migrations/002_split_contact_email_phone.sql', dir);
const splitContactMigrationSql = readFileSync(splitContactMigrationUrl, 'utf8');

test('RSVP section renders a native Czech form with separate email and phone inputs backed by Supabase', () => {
  assert.match(rsvpComponent, /<form[\s\S]*id="rsvp-form"/);
  assert.match(rsvpComponent, /id="rsvp-attending-yes"/);
  assert.match(rsvpComponent, /id="rsvp-attending-no"/);
  assert.match(rsvpComponent, /id="rsvp-full-name"/);
  assert.match(rsvpComponent, /id="rsvp-email"/);
  assert.match(rsvpComponent, /id="rsvp-phone"/);
  assert.doesNotMatch(rsvpComponent, /id="rsvp-contact"/);
  assert.match(rsvpComponent, /id="rsvp-guests-count"/);
  assert.match(rsvpComponent, /id="rsvp-bus-note"/);
  assert.match(rsvpComponent, /id="rsvp-diet-other"/);
  assert.match(rsvpComponent, /id="rsvp-requirements"/);
  assert.match(rsvpComponent, /id="rsvp-submit"/);
  assert.match(rsvpComponent, /jdou za námi/);
  assert.match(rsvpComponent, /submitRsvpToSupabase/);
  assert.doesNotMatch(rsvpComponent, /<iframe/);
  assert.doesNotMatch(rsvpComponent, /googleFormUrl/);
});

test('Supabase client routes dev/prod to dedicated tables, uses INSERT-only Prefer: return=minimal, and never references SUPABASE_PASSWORD', () => {
  assert.match(rsvpClient, /rsvp_responses_dev/);
  assert.match(rsvpClient, /rsvp_responses_prod/);
  assert.match(rsvpClient, /\/rest\/v1\/\$\{tableName\}/);
  assert.match(rsvpClient, /Prefer:\s*'return=minimal'/);
  assert.match(rsvpClient, /apikey:\s*anonKey/);
  assert.doesNotMatch(rsvpClient, /SUPABASE_PASSWORD/);
  assert.doesNotMatch(envConfig, /SUPABASE_PASSWORD/);
  assert.match(envConfig, /https:\/\/dlexwyhyiruppuqwisky\.supabase\.co/);
});

test('SQL migration creates public.rsvp_responses_dev and public.rsvp_responses_prod with INSERT-only Row Level Security', () => {
  assert.equal(existsSync(migrationUrl), true);
  for (const table of ['rsvp_responses_dev', 'rsvp_responses_prod']) {
    assert.match(migrationSql, new RegExp(`create table if not exists public\\.${table}`, 'i'));
    assert.match(migrationSql, new RegExp(`alter table public\\.${table} enable row level security`, 'i'));
    assert.match(migrationSql, new RegExp(`revoke all on table public\\.${table} from anon, authenticated`, 'i'));
    assert.match(migrationSql, new RegExp(`grant insert on table public\\.${table} to anon, authenticated`, 'i'));
  }
  assert.match(migrationSql, /for insert/i);
  assert.doesNotMatch(migrationSql, /for select\s+to\s+anon/i);
  assert.equal(existsSync(splitContactMigrationUrl), true);
  assert.match(splitContactMigrationSql, /add column if not exists email text/i);
  assert.match(splitContactMigrationSql, /add column if not exists phone text/i);
});

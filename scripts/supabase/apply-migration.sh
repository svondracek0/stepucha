#!/usr/bin/env bash
# Applies SQL migrations in supabase/migrations/ to the Supabase PostgreSQL database.
# Reads SUPABASE_PASSWORD (and optional SUPABASE_DB_HOST / SUPABASE_DB_URL) from
# ./.env, ./frontend/.env, or the current shell environment without printing secrets.

set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
MIGRATION_FILE="${1:-$ROOT_DIR/supabase/migrations/001_create_rsvp_responses.sql}"

if [[ ! -f "$MIGRATION_FILE" ]]; then
  echo "Migration file not found: $MIGRATION_FILE" >&2
  exit 1
fi

if ! command -v psql >/dev/null 2>&1; then
  echo "psql is required. Install postgresql-client or paste $MIGRATION_FILE into the Supabase SQL Editor." >&2
  exit 1
fi

# Load variables from root .env or frontend/.env if not already set in shell
for env_file in "$ROOT_DIR/.env" "$ROOT_DIR/frontend/.env"; do
  if [[ -f "$env_file" ]]; then
    set -a
    # shellcheck disable=SC1090
    source "$env_file"
    set +a
  fi
done

SUPABASE_PROJECT_REF="${SUPABASE_PROJECT_REF:-dlexwyhyiruppuqwisky}"
SUPABASE_DB_HOST="${SUPABASE_DB_HOST:-aws-1-eu-west-2.pooler.supabase.com}"
SUPABASE_DB_PORT="${SUPABASE_DB_PORT:-5432}"
SUPABASE_DB_NAME="${SUPABASE_DB_NAME:-postgres}"
SUPABASE_DB_USER="${SUPABASE_DB_USER:-postgres.${SUPABASE_PROJECT_REF}}"

if [[ -n "${SUPABASE_DB_URL:-}" ]]; then
  echo "Applying $(basename "$MIGRATION_FILE") via SUPABASE_DB_URL..."
  psql "$SUPABASE_DB_URL" -v ON_ERROR_STOP=1 -f "$MIGRATION_FILE"
else
  if [[ -z "${SUPABASE_PASSWORD:-}" ]]; then
    echo "SUPABASE_PASSWORD is not set. Add SUPABASE_PASSWORD=... to $ROOT_DIR/.env (git-ignored) and re-run." >&2
    exit 1
  fi
  echo "Applying $(basename "$MIGRATION_FILE") to $SUPABASE_DB_HOST..."
  PGPASSWORD="$SUPABASE_PASSWORD" PGSSLMODE=require psql \
    -h "$SUPABASE_DB_HOST" \
    -p "$SUPABASE_DB_PORT" \
    -U "$SUPABASE_DB_USER" \
    -d "$SUPABASE_DB_NAME" \
    -v ON_ERROR_STOP=1 \
    -f "$MIGRATION_FILE"
fi

echo "Migration applied successfully."

#!/usr/bin/env bash
# Applies SQL migrations in supabase/migrations/ to the Supabase PostgreSQL database.
# Reads SUPABASE_PASSWORD (and optional SUPABASE_DB_HOST / SUPABASE_DB_URL) from
# ./.env, ./frontend/.env, or the current shell environment without printing secrets.

set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
if [[ $# -gt 0 ]]; then
  MIGRATION_FILES=("$1")
else
  mapfile -t MIGRATION_FILES < <(find "$ROOT_DIR/supabase/migrations" -maxdepth 1 -name '*.sql' | sort)
fi

if [[ ${#MIGRATION_FILES[@]} -eq 0 ]]; then
  echo "No migration files found in $ROOT_DIR/supabase/migrations" >&2
  exit 1
fi

for mf in "${MIGRATION_FILES[@]}"; do
  if [[ ! -f "$mf" ]]; then
    echo "Migration file not found: $mf" >&2
    exit 1
  fi
done

if ! command -v psql >/dev/null 2>&1; then
  echo "psql is required. Install postgresql-client or paste the SQL files in supabase/migrations/ into the Supabase SQL Editor." >&2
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

if [[ -z "${SUPABASE_DB_URL:-}" && -z "${SUPABASE_PASSWORD:-}" ]]; then
  echo "SUPABASE_PASSWORD is not set. Add SUPABASE_PASSWORD=... to $ROOT_DIR/.env (git-ignored) and re-run." >&2
  exit 1
fi

for mf in "${MIGRATION_FILES[@]}"; do
  if [[ -n "${SUPABASE_DB_URL:-}" ]]; then
    echo "Applying $(basename "$mf") via SUPABASE_DB_URL..."
    psql "$SUPABASE_DB_URL" -v ON_ERROR_STOP=1 -f "$mf"
  else
    echo "Applying $(basename "$mf") to $SUPABASE_DB_HOST..."
    PGPASSWORD="$SUPABASE_PASSWORD" PGSSLMODE=require psql \
      -h "$SUPABASE_DB_HOST" \
      -p "$SUPABASE_DB_PORT" \
      -U "$SUPABASE_DB_USER" \
      -d "$SUPABASE_DB_NAME" \
      -v ON_ERROR_STOP=1 \
      -f "$mf"
  fi
done

echo "Migrations applied successfully."

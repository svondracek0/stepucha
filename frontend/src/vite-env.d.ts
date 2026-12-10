/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Resolved deployment environment ('dev' or 'prod'). Auto-detected from VERCEL_ENV / Vite mode when unset. */
  readonly VITE_APP_ENV?: 'dev' | 'prod';
  /** Optional Git branch name injected by Vercel/CI (e.g. 'develop' or 'main'). */
  readonly VITE_GIT_BRANCH?: string;
  /** Public Supabase project URL (defaults to the Stepucha Supabase project). */
  readonly VITE_SUPABASE_URL?: string;
  /** Public Supabase Publishable / Anon API key (used with INSERT-only RLS). */
  readonly VITE_SUPABASE_ANON_KEY?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

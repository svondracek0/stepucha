/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Resolved deployment environment ('dev' or 'prod'). Auto-detected from VERCEL_ENV / Vite mode when unset. */
  readonly VITE_APP_ENV?: 'dev' | 'prod';
  /** Optional Git branch name injected by Vercel/CI (e.g. 'develop' or 'main'). */
  readonly VITE_GIT_BRANCH?: string;
  /** Optional override for the embedded RSVP Google Form URL. */
  readonly VITE_RSVP_GOOGLE_FORM_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

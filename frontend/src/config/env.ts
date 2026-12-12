export type AppEnv = 'dev' | 'prod';

export type EnvConfig = {
  /** Resolved deployment environment ('dev' on develop/preview/local, 'prod' on main/production). */
  readonly appEnv: AppEnv;
  readonly isDev: boolean;
  readonly isProd: boolean;
  /** Optional Git branch name injected at build time (e.g. 'develop'). */
  readonly gitBranch: string;
  /** Public Supabase project URL for RSVP submissions. */
  readonly supabaseUrl: string;
  /** Public Supabase Publishable / Anon key (safe in browser with INSERT-only RLS). */
  readonly supabaseAnonKey: string;
};

const DEFAULT_SUPABASE_URL = 'https://dlexwyhyiruppuqwisky.supabase.co';
const appEnv: AppEnv = import.meta.env.VITE_APP_ENV === 'dev' ? 'dev' : 'prod';

export const env: EnvConfig = {
  appEnv,
  isDev: appEnv === 'dev',
  isProd: appEnv === 'prod',
  gitBranch: import.meta.env.VITE_GIT_BRANCH?.trim() ?? '',
  supabaseUrl: (import.meta.env.VITE_SUPABASE_URL?.trim() || DEFAULT_SUPABASE_URL).replace(/\/+$/, ''),
  supabaseAnonKey: import.meta.env.VITE_SUPABASE_ANON_KEY?.trim() ?? '',
};

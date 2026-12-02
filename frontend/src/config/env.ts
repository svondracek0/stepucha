export type AppEnv = 'dev' | 'prod';

export type EnvConfig = {
  /** Resolved deployment environment ('dev' on develop/preview/local, 'prod' on main/production). */
  readonly appEnv: AppEnv;
  readonly isDev: boolean;
  readonly isProd: boolean;
  /** Optional Git branch name injected at build time (e.g. 'develop'). */
  readonly gitBranch: string;
  /** Optional override for the embedded RSVP Google Form URL. */
  readonly rsvpGoogleFormUrl: string;
};

const appEnv: AppEnv = import.meta.env.VITE_APP_ENV === 'dev' ? 'dev' : 'prod';

export const env: EnvConfig = {
  appEnv,
  isDev: appEnv === 'dev',
  isProd: appEnv === 'prod',
  gitBranch: import.meta.env.VITE_GIT_BRANCH?.trim() ?? '',
  rsvpGoogleFormUrl: import.meta.env.VITE_RSVP_GOOGLE_FORM_URL?.trim() ?? '',
};

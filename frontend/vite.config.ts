import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv, type Plugin } from 'vite';

type AppEnv = 'dev' | 'prod';

function resolveAppEnv(mode: string, env: Record<string, string>): AppEnv {
  const explicit = (env.VITE_APP_ENV || process.env.VITE_APP_ENV)?.trim().toLowerCase();
  if (explicit === 'dev' || explicit === 'development' || explicit === 'preview') {
    return 'dev';
  }
  if (explicit === 'prod' || explicit === 'production') {
    return 'prod';
  }

  const vercelEnv = process.env.VERCEL_ENV?.trim().toLowerCase();
  if (vercelEnv === 'production') {
    return 'prod';
  }
  if (vercelEnv === 'preview' || vercelEnv === 'development') {
    return 'dev';
  }

  return mode === 'production' ? 'prod' : 'dev';
}

function appEnvPlugin(appEnv: AppEnv): Plugin {
  return {
    name: 'stepucha-app-env',
    transformIndexHtml(html) {
      if (appEnv !== 'dev') {
        return html;
      }

      const withPrefix = html.replace(/<title>(.*?)<\/title>/i, '<title>[DEV] $1</title>');
      return {
        html: withPrefix,
        tags: [
          {
            tag: 'meta',
            attrs: { name: 'robots', content: 'noindex, nofollow' },
            injectTo: 'head',
          },
        ],
      };
    },
    generateBundle() {
      if (appEnv !== 'dev') {
        return;
      }

      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: 'User-agent: *\nDisallow: /\n',
      });
    },
  };
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const appEnv = resolveAppEnv(mode, env);
  const gitBranch =
    (
      env.VITE_GIT_BRANCH ||
      process.env.VITE_GIT_BRANCH ||
      process.env.VERCEL_GIT_COMMIT_REF ||
      process.env.GITHUB_REF_NAME ||
      ''
    ).trim();

  return {
    plugins: [react(), appEnvPlugin(appEnv)],
    define: {
      'import.meta.env.VITE_APP_ENV': JSON.stringify(appEnv),
      'import.meta.env.VITE_GIT_BRANCH': JSON.stringify(gitBranch),
    },
  };
});

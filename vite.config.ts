import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

function normalizeBasePath(rawBase: string): string {
  const trimmed = rawBase.trim();
  if (!trimmed || trimmed === '/') return '/';
  const withLeading = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  return withLeading.endsWith('/') ? withLeading : `${withLeading}/`;
}

/**
 * Resolves the Vite base path dynamically:
 * 1. Local dev (`serve`): always '/'
 * 2. Explicit `VITE_BASE_PATH` env var (e.g. '/' for custom domain or '/repo-name/')
 * 3. Custom domain file (`public/CNAME`): automatically uses '/'
 * 4. GitHub Actions (`GITHUB_REPOSITORY`):
 *    - User/org root repo (`<owner>.github.io`): '/'
 *    - Project repository (`<owner>/<repo>`): '/<repo>/'
 * 5. Fallback default: '/'
 */
function resolveViteBase(command: 'serve' | 'build'): string {
  if (command === 'serve') {
    return '/';
  }

  const explicitBase = process.env.VITE_BASE_PATH;
  if (explicitBase && explicitBase.trim().length > 0) {
    return normalizeBasePath(explicitBase);
  }

  const cnamePath = path.resolve(process.cwd(), 'public', 'CNAME');
  if (fs.existsSync(cnamePath)) {
    return '/';
  }

  if (process.env.GITHUB_ACTIONS === 'true' && process.env.GITHUB_REPOSITORY) {
    const [owner = '', repo = ''] = process.env.GITHUB_REPOSITORY.split('/');
    if (repo) {
      const isUserOrOrgRootRepo =
        repo.toLowerCase() === `${owner.toLowerCase()}.github.io`;
      return isUserOrOrgRootRepo ? '/' : normalizeBasePath(repo);
    }
  }

  return '/';
}

/**
 * Generates `dist/404.html` calibrated to the active Vite `base` path so direct visits
 * and browser refreshes on React Router sub-routes redirect seamlessly to `index.html`
 * on GitHub Pages while preserving pathname, query string, and hash fragment.
 */
function githubPagesSpaFallbackPlugin(basePath: string): Plugin {
  const pathSegmentsToKeep = basePath.split('/').filter(Boolean).length;

  return {
    name: 'orbit-github-pages-spa-fallback',
    apply: 'build',
    closeBundle() {
      const distDir = path.resolve(process.cwd(), 'dist');
      if (!fs.existsSync(distDir)) return;

      const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>ORBIT — Redirecting</title>
    <script>
      (function () {
        var pathSegmentsToKeep = ${pathSegmentsToKeep};
        var l = window.location;
        var baseSegments = l.pathname.split('/').slice(0, 1 + pathSegmentsToKeep).join('/');
        var routePath = l.pathname
          .slice(1)
          .split('/')
          .slice(pathSegmentsToKeep)
          .join('/')
          .replace(/&/g, '~and~');
        var queryPart = l.search ? '&' + l.search.slice(1).replace(/&/g, '~and~') : '';
        l.replace(
          l.protocol +
            '//' +
            l.hostname +
            (l.port ? ':' + l.port : '') +
            baseSegments +
            '/?/' +
            routePath +
            queryPart +
            l.hash
        );
      })();
    </script>
  </head>
  <body></body>
</html>
`;

      fs.writeFileSync(path.join(distDir, '404.html'), html, 'utf-8');
    },
  };
}

// https://vite.dev/config/
export default defineConfig(({ command }) => {
  const base = resolveViteBase(command);

  return {
    base,
    plugins: [react(), tailwindcss(), githubPagesSpaFallbackPlugin(base)],
    build: {
      rollupOptions: {
        output: {
          manualChunks: {
            'vendor-motion': ['framer-motion'],
            'vendor-router': ['react-router-dom'],
            'vendor-icons': ['lucide-react'],
          },
        },
      },
    },
  };
});

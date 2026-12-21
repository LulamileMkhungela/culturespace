import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const base = process.env.VITE_BASE_PATH || '/';
const siteRoot = base.replace(/\/+$/, '');

function githubPagesFallbackPlugin() {
  const sitePrefix = `${siteRoot}/`;
  const appRoot = `${siteRoot}/`;
  const source = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Opening Culture Space…</title>
  </head>
  <body>
    <p>Opening Culture Space…</p>
    <script>
      (() => {
        const siteRoot = ${JSON.stringify(siteRoot)};
        const sitePrefix = ${JSON.stringify(sitePrefix)};
        const appRoot = ${JSON.stringify(appRoot)};
        const { pathname, search, hash } = window.location;
        let route;

        if (pathname === siteRoot || pathname === sitePrefix) {
          route = '/';
        } else if (pathname.startsWith(sitePrefix)) {
          route = pathname.slice(siteRoot.length);
        } else {
          document.body.textContent = 'This page could not be found.';
          return;
        }

        if (route.slice(route.lastIndexOf('/') + 1).includes('.')) {
          document.body.textContent = 'This page could not be found.';
          return;
        }

        const appRoute = route + search + hash;
        window.location.replace(appRoot + '?__ghpages_route=' + encodeURIComponent(appRoute));
      })();
    </script>
  </body>
</html>`;

  return {
    name: 'github-pages-spa-fallback',
    apply: 'build',
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: '404.html', source });
    },
  };
}

export default defineConfig({
  base,
  define: {
    __APP_BASE_URL__: JSON.stringify(base),
  },
  plugins: [react(), githubPagesFallbackPlugin()],
  server: {
    host: '0.0.0.0',
    port: 5173,
    strictPort: true,
    allowedHosts: true,
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:4000',
        changeOrigin: true,
      },
    },
  },
  preview: {
    host: '0.0.0.0',
    port: 4173,
    allowedHosts: true,
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:4000',
        changeOrigin: true,
      },
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('/src/data/products.js')) return 'catalog';
          if (id.includes('/node_modules/')) return 'vendor';
        },
      },
    },
  },
});

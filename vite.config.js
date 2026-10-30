import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import svgr from 'vite-plugin-svgr'

/** Make Vite CSS link non-render-blocking (print→all onload). */
function asyncCss() {
  return {
    name: 'async-css',
    enforce: 'post',
    transformIndexHtml(html) {
      return html.replace(
        /<link rel="stylesheet"([^>]*?) href="([^"]+\.css)"([^>]*)>/g,
        (
          _m,
          pre,
          href,
          post,
        ) =>
          `<link rel="stylesheet"${pre} href="${href}"${post} media="print" onload="this.media='all'"><noscript><link rel="stylesheet" href="${href}"></noscript>`,
      );
    },
  };
}

export default defineConfig({
  plugins: [
    react(),
    svgr({
      include: '**/*.svg?react',
    }),
    asyncCss(),
  ],
  test: {
    globals: true,
    environment: 'happy-dom',
    setupFiles: ['./src/test/setup.js'],
    css: false,
  },
  build: {
    cssCodeSplit: true,
    modulePreload: {
      polyfill: false,
      resolveDependencies: (_filename, deps) =>
        deps.filter(
          (d) =>
            !d.includes('sentry') &&
            !d.includes('BlogPost') &&
            !d.includes('dompurify') &&
            !d.includes('Dashboard') &&
            !d.includes('SolarIconAll'),
        ),
    },
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return;
          if (id.includes('@sentry')) return 'sentry';
          if (id.includes('dompurify')) return 'dompurify';
          if (
            id.includes('react-dom') ||
            id.includes('react-router') ||
            id.includes('/react/') ||
            id.includes('react-helmet-async')
          ) {
            return 'react-vendor';
          }
        },
      },
    },
  },
  server: {
    host: '0.0.0.0',
    port: 5173,
    /* Mirrors the Vercel rewrite so dev can use VITE_API_BASE_URL=/api/v1.
       The production API does not allow the localhost origin, so a direct
       browser fetch would be blocked by CORS. */
    proxy: {
      '/api': {
        target:
          process.env.DEV_API_TARGET ||
          (process.env.LOCAL_API === '0'
            ? 'https://coremega-api-staging-4929ecf2dd-coremega-api.apps.ir-central1.arvancaas.ir'
            : 'http://127.0.0.1:8000'),
        changeOrigin: true,
      },
      '/go': {
        target:
          process.env.DEV_API_TARGET ||
          (process.env.LOCAL_API === '0'
            ? 'https://coremega-api-staging-4929ecf2dd-coremega-api.apps.ir-central1.arvancaas.ir'
            : 'http://127.0.0.1:8000'),
        changeOrigin: true,
      },
      '/media': {
        target: 'https://coremega-media-staging.s3.ir-thr-at1.arvanstorage.ir',
        changeOrigin: true,
      },
    },
  },
})

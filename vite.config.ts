import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icons/favicon.png', 'icons/tappascore-apple-touch.png', 'icons/tappascore-192.png', 'icons/tappascore-512.png', 'icons/tappascore-maskable.png'],
      manifest: {
        name: 'TappaScore',
        short_name: 'TappaScore',
        description: 'Live cricket scoring, matches and player statistics.',
        start_url: '/',
        scope: '/',
        display: 'standalone',
        orientation: 'portrait-primary',
        theme_color: '#0B0B0B',
        background_color: '#0B0B0B',
        icons: [
          {
            src: '/icons/tappascore-192.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any',
          },
          {
            src: '/icons/tappascore-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any',
          },
          {
            src: '/icons/tappascore-maskable.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg,woff,woff2}'],
        skipWaiting: true,
        clientsClaim: true,
        cleanupOutdatedCaches: true,
        // CRITICAL SERVICE WORKER SAFETY RULES:
        // Do NOT cache or intercept API, Socket.IO, backend traffic, SEO files, or static informational pages
        navigateFallbackDenylist: [
          /^\/api\//,
          /^\/socket.io\//,
          /^\/robots\.txt$/,
          /^\/sitemap\.xml$/,
          /^\/ads\.txt$/,
          /^\/about(\/|$)/,
          /^\/contact(\/|$)/,
          /^\/privacy-policy(\/|$)/,
          /^\/terms(\/|$)/,
          /^\/disclaimer(\/|$)/,
          /^\/how-to-use(\/|$)/,
          /^\/cricket-scoring-guide(\/|$)/,
          /^\/faq(\/|$)/,
        ],
        runtimeCaching: [
          {
            urlPattern: ({ url }) => url.pathname.startsWith('/api') || url.pathname.startsWith('/socket.io'),
            handler: 'NetworkOnly',
          },
        ],
      },
      devOptions: {
        enabled: true,
      },
    }),
  ],
  server: {
    port: 5173,
    host: true,
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:5000',
        changeOrigin: true,
      },
      '/socket.io': {
        target: 'http://127.0.0.1:5000',
        ws: true,
        changeOrigin: true,
      },
    },
  },
});

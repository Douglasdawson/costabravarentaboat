import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import compression from "vite-plugin-compression";
import { VitePWA } from "vite-plugin-pwa";
import { visualizer } from "rollup-plugin-visualizer";

export default defineConfig({
  plugins: [
    react(),
    // Pre-compress assets with Brotli at build time (10-20% smaller than gzip)
    compression({
      algorithm: "brotliCompress",
      ext: ".br",
      threshold: 1024,
    }),
    // Service worker (Workbox via vite-plugin-pwa).
    //
    // Strategy: precache the app shell + hashed chunks so the license verifier
    // (and the rest of the SPA) abre offline. Runtime caching SOLO para
    // assets estáticos pesados (fonts, imágenes). El API queda explícitamente
    // fuera — el modelo de inquiries necesita red garantizada y los GET de
    // precios/disponibilidad no deben servirse stale.
    VitePWA({
      registerType: "autoUpdate",
      // "auto" injects a classic, parser-blocking <script src="/registerSW.js">
      // in <head>, and that file is served no-cache (server/vite.ts) so it costs a
      // full round-trip before the parser can move on. Defer it.
      injectRegister: "script-defer",
      // Don't touch our manifest at /manifest.json — we maintain it manually.
      manifest: false,
      // Honor existing index.html link rel="manifest".
      includeManifestIcons: false,
      workbox: {
        globDirectory: "dist/public",
        globPatterns: [
          "**/*.{js,css,html,woff2}",
          "assets/**/*.{avif,webp,svg}",
        ],
        // Exclude server-injected HTML, sourcemaps, and the manifest itself
        // (manifest is served with no-cache so updates land immediately).
        globIgnores: [
          "**/sw.js",
          "**/registerSW.js",
          "**/workbox-*.js",
          "manifest.json",
          "**/*.map",
          // Keep the install payload lean (load audit 2026-06-11, A7): the
          // admin bundle, the 7 non-active language packs, charts and the
          // blog runtime are huge and already covered by runtime caching
          // once actually visited. Precaching them cost ~3.5 MB on install.
          "assets/CRMDashboard-*.js",
          "assets/{ca,de,en,fr,it,nl,ru}-*.js",
          "assets/vendor-charts-*.js",
          "assets/blog-detail-*.js",
        ],
        // SPA fallback for offline navigation — but never hijack API, admin
        // sessions, sitemap, feed, or hashed assets.
        navigateFallback: "/index.html",
        navigateFallbackDenylist: [
          /^\/api\//,
          /^\/admin\//,
          /^\/assets\//,
          /^\/sitemap.*\.xml$/,
          /^\/feed\.xml$/,
          /^\/robots\.txt$/,
          /^\/\.well-known\//,
          /^\/llms.*\.txt$/,
          // Enlaces vanity que el servidor redirige (302) a Google Reviews. Sin esto,
          // el SW serviría la SPA y mostraría su 404 en vez de dejar pasar al servidor.
          /^\/(resena|resenas|review|reviews)\/?$/i,
          // Fichas de barco de las motos de agua / eFoil y rutas Wix "motos de
          // agua": el servidor las redirige (301) a su landing (server/seo/redirects.ts).
          /^\/([a-z]{2}\/)?(barco|boat|bateau|boot|barca|vaixell|lodka)\/(jetski-circuito|jetski-excursion-monitor|efoil-blanes)\/?$/,
          /^\/([a-z]{2}\/)?(motos-de-agua|excursiones-moto-agua)\/?$/,
          // Hub de la escuela nautica sin prefijo de idioma: el servidor lo redirige (301) a
          // /es/escuela-nautica-blanes (server/seo/redirects.ts, BARE_LANDING_REDIRECTS).
          /^\/escuela-nautica-blanes\/?$/,
        ],
        cleanupOutdatedCaches: true,
        skipWaiting: true,
        clientsClaim: true,
        // 4 MB — our largest chunk (vendor-charts) is below this; raises the
        // default 2 MB cap so precache doesn't silently drop big chunks.
        maximumFileSizeToCacheInBytes: 4 * 1024 * 1024,
        runtimeCaching: [
          {
            // Self-hosted fonts (Clash Display + Archivo).
            urlPattern: ({ url, sameOrigin }) =>
              sameOrigin && url.pathname.startsWith("/fonts/"),
            handler: "CacheFirst",
            options: {
              cacheName: "fonts",
              expiration: {
                maxEntries: 16,
                maxAgeSeconds: 60 * 60 * 24 * 365,
              },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
          {
            // Static images under /images and unhashed assets.
            urlPattern: ({ url, request, sameOrigin }) =>
              sameOrigin &&
              request.destination === "image" &&
              (url.pathname.startsWith("/images/") ||
                url.pathname === "/og-image.webp"),
            handler: "CacheFirst",
            options: {
              cacheName: "images",
              expiration: {
                maxEntries: 80,
                maxAgeSeconds: 60 * 60 * 24 * 30,
              },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
        ],
      },
      // Don't register the SW in dev — avoids confusing HMR + stale chunks.
      devOptions: {
        enabled: false,
      },
    }),
    // Bundle analysis — opt-in via `ANALYZE=1 npm run build`. Emits dist/stats.html
    // (treemap + gzip/brotli sizes). Never runs in normal/prod builds.
    ...(process.env.ANALYZE
      ? [
          visualizer({
            filename: "dist/stats.html",
            template: "treemap",
            gzipSize: true,
            brotliSize: true,
          }),
        ]
      : []),
  ],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "client", "src"),
      "@shared": path.resolve(import.meta.dirname, "shared"),
      "@assets": path.resolve(import.meta.dirname, "attached_assets"),
    },
    dedupe: ["react", "react-dom"],
  },
  root: path.resolve(import.meta.dirname, "client"),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true,
    sourcemap: false,
    minify: "esbuild",
    // Surface any chunk that creeps past ~600KB so bloat is caught in CI/build logs.
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules/react/") || id.includes("node_modules/react-dom/") || id.includes("node_modules/scheduler/")) {
            return "vendor-react";
          }
          if (id.includes("node_modules/@tanstack/")) {
            return "vendor-query";
          }
          // clsx and use-sync-external-store are shared by the public entry
          // (wouter, cva) AND recharts; without an explicit rule rollup parks
          // them inside vendor-charts, dragging 94kb br of charts into every
          // public page (load audit 2026-06-11, C1).
          if (id.includes("node_modules/clsx") || id.includes("node_modules/use-sync-external-store")) {
            return "vendor-react";
          }
          if (id.includes("node_modules/recharts") || id.includes("node_modules/d3-")) {
            return "vendor-charts";
          }
          if (id.includes("node_modules/leaflet") || id.includes("node_modules/react-leaflet") || id.includes("node_modules/@react-leaflet/")) {
            return "vendor-maps";
          }
          if (id.includes("node_modules/framer-motion")) {
            return "vendor-motion";
          }
          if (id.includes("node_modules/date-fns")) {
            return "vendor-date";
          }
          if (id.includes("node_modules/lucide-react")) {
            return "vendor-icons";
          }
          if (id.includes("node_modules/zod") || id.includes("node_modules/react-hook-form") || id.includes("node_modules/@hookform/")) {
            return "vendor-form";
          }
          if (id.includes("node_modules/@radix-ui/")) {
            return "vendor-ui";
          }
          if (id.includes("node_modules/@stripe/")) {
            return "vendor-stripe";
          }
        },
      },
    },
  },
  server: {
    fs: {
      strict: true,
      deny: ["**/.*"],
    },
  },
});

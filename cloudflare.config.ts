import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig({
  worker: defineWorker({
    name: "movie-web-app",
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-12-02",
    // Fills process.env from vars/secrets, which src/lib/tmdb.ts and src/app/layout.tsx read.
    compatibilityFlags: ["nodejs_compat"],
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    env: {
      ASSETS: bindings.assets(),
      VINEXT_KV_CACHE: bindings.kv({ id: "da3e6e9566eb4407a6d2645f1a3b6075" }),
      TMDB_API_TOKEN: bindings.secret(),
      SITE_URL: bindings.text("https://movie-web-app.magixx.workers.dev"),
    },
  }),
});

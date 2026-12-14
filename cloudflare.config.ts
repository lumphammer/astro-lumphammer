import { bindings, defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "astro-lumphammer",
    compatibilityDate: "2026-06-05",
    compatibilityFlags: ["nodejs_compat", "global_fetch_strictly_public"],
    entrypoint: "src/worker.ts",
    observability: {
      enabled: true,
    },
    env: {
      COUNTER_KV: bindings.kv({
        id: "fa052c8d3c134446954fc15b730df7d8",
      }),
      ASSETS: bindings.assets(),
    },
  },
});

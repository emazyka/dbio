import { fileURLToPath } from "node:url";

export default defineNuxtConfig({
  srcDir: fileURLToPath(new URL("./app", import.meta.url)),
  compatibilityDate: "2025-01-01",
  devtools: { enabled: true },
  modules: ["@nuxt/ui"],
  css: [fileURLToPath(new URL("./app/assets/css/main.css", import.meta.url))],
  dir: {
    public: fileURLToPath(new URL("./public", import.meta.url))
  },
  colorMode: {
    preference: "system",
    fallback: "dark",
    classSuffix: ""
  },
  app: {
    head: {
      meta: [
        { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
        { name: "theme-color", content: "#0f172a", media: "(prefers-color-scheme: dark)" },
        { name: "theme-color", content: "#f8fafc", media: "(prefers-color-scheme: light)" }
      ]
    }
  },
  build: {
    transpile: ["@dbio/core"]
  },
  vite: {
    resolve: {
      preserveSymlinks: true
    }
  },
  typescript: {
    tsConfig: {
      include: ["../types/**/*.d.ts"]
    }
  }
});

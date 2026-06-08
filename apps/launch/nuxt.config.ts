import { pagesBuildConfig } from "@dbio/pages-config";

export default defineNuxtConfig({
  ...pagesBuildConfig(),
  compatibilityDate: "2025-01-01",
  devtools: { enabled: true },
  modules: ["@nuxt/ui"],
  css: ["~/assets/css/main.css"],
  devServer: {
    port: 3002
  },
  colorMode: {
    preference: "system",
    fallback: "dark",
    classSuffix: ""
  },
  app: {
    head: {
      title: "DBio",
      meta: [
        { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
        { name: "description", content: "Domain apps for signals, prediction error, and ledger." }
      ]
    }
  }
});

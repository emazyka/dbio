export function normalizePagesBase(base: string): string {
  let normalized = base.trim() || "/";

  if (!normalized.startsWith("/")) {
    normalized = `/${normalized}`;
  }

  if (!normalized.endsWith("/")) {
    normalized = `${normalized}/`;
  }

  return normalized;
}

export function pagesBuildConfig() {
  if (process.env.NUXT_PAGES !== "1") {
    return {};
  }

  const baseURL = normalizePagesBase(process.env.NUXT_APP_BASE_URL ?? "/dbio/");

  return {
    ssr: false,
    app: {
      baseURL
    },
    nitro: {
      preset: "static" as const
    }
  };
}

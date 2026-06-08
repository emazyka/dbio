#!/usr/bin/env node
/**
 * GitHub Pages bundle — two phases:
 *
 * 1. Build each app into its own standalone `apps/<name>/dist/`
 *    (correct base URL per app: launch at repo root, domains in subfolders)
 *
 * 2. Assemble `dist-pages/` for deployment:
 *    - launch → dist-pages/          (site root / launchpad)
 *    - debio  → dist-pages/debio/     (linked from launch cards)
 *    - delivery → dist-pages/delivery/
 *
 * The workflow uploads `dist-pages/` — see .github/workflows/github-pages-deploy.yaml
 */
import { execSync } from "node:child_process";
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const root = join(scriptDir, "..");
const outDir = join(root, "dist-pages");
const zipPath = join(root, "dbio-pages.zip");

function normalizePagesBase(base) {
  let normalized = (base || "/").trim();
  if (!normalized.startsWith("/")) normalized = `/${normalized}`;
  if (!normalized.endsWith("/")) normalized = `${normalized}/`;
  return normalized;
}

const repoBase = normalizePagesBase(process.env.NUXT_APP_BASE_URL || "/dbio/");

const domainApps = JSON.parse(
  readFileSync(join(root, "apps/launch/data/apps.json"), "utf8")
).map((app) => ({
  dir: app.id,
  segment: app.path
}));

/** launch at repo root; each domain app in its own subfolder */
const apps = [{ dir: "launch", segment: "" }, ...domainApps];

// ── Phase 1: standalone dist per app ────────────────────────────────────────

console.log("Phase 1 — build each app into apps/<name>/dist/\n");

for (const app of apps) {
  const cwd = join(root, "apps", app.dir);
  const appDist = join(cwd, "dist");
  const appBase = app.segment ? `${repoBase}${app.segment}/` : repoBase;

  console.log(`→ ${app.dir}: base ${appBase}`);

  execSync("pnpm generate", {
    cwd,
    stdio: "inherit",
    env: {
      ...process.env,
      NUXT_PAGES: "1",
      NUXT_APP_BASE_URL: appBase
    }
  });

  rmSync(appDist, { recursive: true, force: true });
  mkdirSync(appDist, { recursive: true });
  cpSync(join(cwd, ".output/public"), appDist, { recursive: true });
}

// ── Phase 2: assemble dist-pages for GitHub Pages ───────────────────────────

console.log("\nPhase 2 — copy standalone dist folders into dist-pages/\n");

rmSync(outDir, { recursive: true, force: true });
mkdirSync(outDir, { recursive: true });

for (const app of apps) {
  const source = join(root, "apps", app.dir, "dist");
  const target = app.segment ? join(outDir, app.segment) : outDir;

  console.log(
    `→ apps/${app.dir}/dist/ → dist-pages/${app.segment ? `${app.segment}/` : "(root)"}`
  );

  mkdirSync(target, { recursive: true });
  cpSync(source, target, { recursive: true });
}

writeFileSync(join(outDir, ".nojekyll"), "");

rmSync(zipPath, { force: true });
execSync(`cd "${outDir}" && zip -qr "${zipPath}" .`, { stdio: "inherit" });

console.log(`\n✓ Standalone builds: apps/*/dist/`);
console.log(`✓ Deploy bundle:     ${outDir}`);
console.log(`✓ Zip archive:       ${zipPath}`);

import { fileURLToPath } from "node:url";
import { pagesBuildConfig } from "@dbio/pages-config";

const rootDir = fileURLToPath(new URL(".", import.meta.url));
const appDir = fileURLToPath(new URL("./app", import.meta.url));

export default defineNuxtConfig({
  extends: ["../../packages/shell"],
  srcDir: appDir,
  devServer: {
    port: 3001
  },
  alias: {
    "#dbio/profile": fileURLToPath(new URL("./domain.profile.ts", import.meta.url)),
    "#dbio/demo-seed": fileURLToPath(new URL("./demo.seed.ts", import.meta.url))
  },
  vite: {
    resolve: {
      alias: {
        "#dbio/profile": fileURLToPath(new URL("./domain.profile.ts", import.meta.url)),
        "#dbio/demo-seed": fileURLToPath(new URL("./demo.seed.ts", import.meta.url))
      }
    }
  },
  nitro: {
    alias: {
      "#dbio/profile": fileURLToPath(new URL("./domain.profile.ts", import.meta.url)),
      "#dbio/demo-seed": fileURLToPath(new URL("./demo.seed.ts", import.meta.url))
    }
  },
  typescript: {
    tsConfig: {
      compilerOptions: {
        paths: {
          "#dbio/profile": [`${rootDir}/domain.profile.ts`],
          "#dbio/demo-seed": [`${rootDir}/demo.seed.ts`]
        }
      }
    }
  },
  ...pagesBuildConfig()
});

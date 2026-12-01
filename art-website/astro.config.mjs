import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "astro/config";
import react from "@astrojs/react";

const root = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  integrations: [react()],
  vite: {
    ssr: {
      noExternal: ["@amay/design-system"],
    },
    server: {
      fs: {
        // Design-system (file:../design-system) serves fontsource files from its own node_modules.
        allow: [root, path.resolve(root, "../design-system")],
      },
    },
  },
});

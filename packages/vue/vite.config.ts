import { resolve } from "path";

import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";
import dts from "vite-plugin-dts";

export default defineConfig({
  resolve: {
    alias: {
      "@design-system-rte/core": resolve(__dirname, "../core"),
      "/assets": resolve(__dirname, "../core/assets"),
    },
  },
  plugins: [
    vue(),
    dts({
      include: ["src"],
      exclude: ["**/stories/**", "**/*.stories.*"],
      insertTypesEntry: true,
      // Keeps the package name instead of a relative path to the core sources.
      aliasesExclude: ["@design-system-rte/core"],
      tsconfigPath: "./tsconfig.dts.json",
      // The plugin only logs these errors, and leaves the declaration file out of the package.
      afterDiagnostic: (diagnostics) => {
        if (diagnostics.some(({ code }) => code >= 4000 && code < 5000)) {
          throw new Error("Some declaration files could not be generated.");
        }
      },
    }),
  ],
  build: {
    lib: {
      entry: resolve(__dirname, "src/index.ts"),
      fileName: "vue-package",
      // ES only: each icon is a separate chunk, loaded on demand.
      formats: ["es"],
      cssFileName: "style",
    },
    rollupOptions: {
      external: ["vue", /^@dnd-kit\//],
      output: {
        chunkFileNames: "chunks/[name]-[hash].js",
      },
    },
  },
});

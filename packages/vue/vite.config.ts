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
      include: ["src/index.ts", "src/styles.d.ts", "src/components"],
      exclude: ["**/stories/**", "**/*.stories.*"],
      insertTypesEntry: true,
      // Keeps the package name instead of a relative path to the core sources.
      aliasesExclude: ["@design-system-rte/core"],
      tsconfigPath: "./tsconfig.dts.json",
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
      external: ["vue"],
      output: {
        chunkFileNames: "chunks/[name]-[hash].js",
      },
    },
  },
});

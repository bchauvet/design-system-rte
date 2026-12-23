import { join, dirname, resolve } from "path";

import type { StorybookConfig } from "@storybook/vue3-vite";

function getAbsolutePath(value: string): string {
  return dirname(require.resolve(join(value, "package.json")));
}
const config: StorybookConfig = {
  stories: ["../src/**/*.stories.@(js|mjs|ts)"],
  addons: [getAbsolutePath("@storybook/addon-docs"), getAbsolutePath("@storybook/addon-a11y")],
  framework: {
    name: getAbsolutePath("@storybook/vue3-vite") as "@storybook/vue3-vite",
    options: {
      docgen: { plugin: "vue-component-meta", tsconfig: resolve(__dirname, "../tsconfig.app.json") },
    },
  },
  staticDirs: [{ from: "../../core/assets", to: "/assets" }],
};
export default config;

import pluginVue from "eslint-plugin-vue";
import globals from "globals";
import tseslint from "typescript-eslint";
import vueParser from "vue-eslint-parser";

import baseConfig from "../../eslint.config.js";

// The shared rules (import order, formatting) also apply to .vue files.
const baseConfigWithVue = baseConfig.map((config) =>
  config.files?.includes("**/*.{js,ts,jsx,tsx}") ? { ...config, files: [...config.files, "**/*.vue"] } : config,
);

export default tseslint.config(
  ...pluginVue.configs["flat/recommended"],
  // Last, so that Prettier has the final say on formatting.
  ...baseConfigWithVue,
  {
    files: ["**/*.vue"],
    languageOptions: {
      parser: vueParser,
      parserOptions: {
        parser: tseslint.parser,
      },
    },
    rules: {
      "no-undef": "off",
      // Component names match React and Angular (Button, Badge, Icon...).
      "vue/multi-word-component-names": "off",
      // Optional props without a default stay undefined, as in the core interfaces.
      "vue/require-default-prop": "off",
    },
  },
  {
    files: ["scripts/**/*.js"],
    languageOptions: {
      globals: globals.node,
    },
  },
);

import type { Preview } from "@storybook/vue3-vite";
import { createApp } from "vue";

import ThemeSelector from "./template/ThemeSelector/ThemeSelector.vue";
import "@design-system-rte/core/css/rte-fonts.css";

import "./preview.scss";

const preview: Preview = {
  decorators: [
    (_, { id, viewMode }) => {
      const isHeader = id.includes("composants-header");
      const isFullWidth = isHeader || id.includes("sidenav");
      return {
        setup: () => ({
          wrapperStyle: {
            backgroundColor: "var(--background-default)",
            marginTop: viewMode === "story" ? "80px" : "0",
            padding: isHeader ? "0" : "24px",
          },
          contentStyle: isFullWidth ? { width: "100%" } : { margin: "auto", width: "fit-content" },
        }),
        template: `<div :style="wrapperStyle"><div :style="contentStyle"><story /></div></div>`,
      };
    },
  ],
  // The theme selector outlives the stories and could keep the focus of the previous one.
  beforeEach: () => {
    (document.activeElement as HTMLElement | null)?.blur();
  },
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    options: {
      storySort: {
        order: ["Composants"],
        method: "alphabetical",
        locales: "fr-FR",
      },
    },
    composed: {
      remoteId: "vue",
    },
  },
};

// Mounted once, outside of the stories, so that it is available on both story and docs pages.
const themeSelectorRoot = document.createElement("div");
document.body.prepend(themeSelectorRoot);
createApp(ThemeSelector).mount(themeSelectorRoot);

export default preview;

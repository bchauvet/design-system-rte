<script setup lang="ts">
import {
  SIDENAV_DEFAULT_NAV_ARIA_LABEL,
  sideNavCollapsedSize,
  sideNavPanelSize,
} from "@design-system-rte/core/components/side-nav/side-nav.constants";
import type { BaseSideNavProps as CoreBaseSideNavProps } from "@design-system-rte/core/components/side-nav/side-nav.interface";
import { computed } from "vue";

import style from "./BaseSideNav.module.scss";

// showScrollbar, autoCollapse and scrollable have no effect on the React component either.
interface BaseSideNavProps extends Omit<CoreBaseSideNavProps, "showScrollbar" | "autoCollapse" | "scrollable"> {
  ariaLabel?: string;
}

const {
  size = "m",
  showHeader = true,
  showFooter = true,
  appearance = "brand",
  contrast = "high",
  isCollapsed,
  ariaLabel = SIDENAV_DEFAULT_NAV_ARIA_LABEL,
} = defineProps<BaseSideNavProps>();

defineSlots<{
  /** Content of the page, next to the panel. */
  default?(): unknown;
  header?(): unknown;
  body?(): unknown;
  footer?(): unknown;
}>();

const width = computed(() => `${isCollapsed ? sideNavCollapsedSize : sideNavPanelSize[size]}px`);
</script>

<template>
  <div :class="style.sideNavContainer">
    <nav
      :class="style.sideNav"
      :aria-label="ariaLabel"
      :data-collapsed="isCollapsed"
      :data-appearance="appearance"
      :data-contrast="contrast"
      :style="{ minWidth: width, maxWidth: width }"
    >
      <div v-if="showHeader && $slots.header" :class="style.sideNavHeader"><slot name="header" /></div>
      <div v-if="$slots.body" :class="style.sideNavBody"><slot name="body" /></div>
      <div v-if="showFooter && $slots.footer" :class="style.sideNavFooter"><slot name="footer" /></div>
    </nav>
    <div v-if="$slots.default" :class="style.sideNavContent"><slot /></div>
  </div>
</template>

<script setup lang="ts">
import type { DividerAppearance } from "@design-system-rte/core/components/divider/divider.interface";
import type { SideNavAppearance } from "@design-system-rte/core/components/side-nav/side-nav.interface";

import Divider from "../divider/Divider.vue";

import style from "./SideNav.module.scss";

defineProps<{
  isCollapsed: boolean;
  isCompact?: boolean;
  appearance: SideNavAppearance;
  dividerAppearance: DividerAppearance;
}>();
</script>

<template>
  <div :class="style.sideNavHeaderContainer" :data-compact="isCompact" :data-collapsed="isCollapsed">
    <div
      :class="style.sideNavHeader"
      :data-collapsed="isCollapsed"
      :data-appearance="appearance"
      :data-compact="isCompact"
    >
      <slot />
    </div>
    <Divider :appearance="dividerAppearance" />
  </div>
</template>

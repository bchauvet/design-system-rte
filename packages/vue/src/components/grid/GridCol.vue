<script setup lang="ts">
import type { ColProps } from "@design-system-rte/core/components/grid/grid.interface";
import { computed } from "vue";

import "@design-system-rte/core/components/grid/grid.scss";

const props = defineProps<ColProps>();

const BREAKPOINTS = ["xxs", "xs", "s", "m", "l", "xl"] as const;

const spanClasses = computed(() =>
  BREAKPOINTS.filter((breakpoint) => props[breakpoint]).map(
    (breakpoint) => `rte-col-${breakpoint}-${props[breakpoint]}`,
  ),
);
</script>

<template>
  <div :class="['rte-col', spanClasses]">
    <slot />
  </div>
</template>

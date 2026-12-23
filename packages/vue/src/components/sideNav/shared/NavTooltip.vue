<script setup lang="ts">
import { PassThrough } from "../../button/button-badge";
import Tooltip from "../../tooltip/Tooltip.vue";

/** Gives the label of an element when the navigation is collapsed to its icons. */
defineProps<{ label: string; isCollapsed: boolean }>();
</script>

<template>
  <component
    :is="isCollapsed && label ? Tooltip : PassThrough"
    v-bind="
      isCollapsed && label
        ? {
            label,
            position: 'right',
            arrow: false,
            gap: 12,
            shouldFocusTrigger: false,
            triggerStyles: { outline: 'none' },
          }
        : undefined
    "
  >
    <slot />
  </component>
</template>

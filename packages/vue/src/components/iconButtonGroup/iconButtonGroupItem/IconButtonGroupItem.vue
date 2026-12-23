<script setup lang="ts">
import type { TooltipProps } from "@design-system-rte/core/components/tooltip/tooltip.interface";

import Icon from "../../icon/Icon.vue";
import Tooltip from "../../tooltip/Tooltip.vue";
import style from "../IconButtonGroup.module.scss";

defineProps<{
  name: string;
  label: string;
  appearance: "brand" | "neutral";
  orientation: "horizontal" | "vertical";
  tooltipPosition: TooltipProps["position"];
  isActive: boolean;
  isFirst: boolean;
  isLast: boolean;
  isCompact?: boolean;
  isDisabled?: boolean;
  isGroupDisabled?: boolean;
}>();

const emit = defineEmits<{ click: [] }>();
</script>

<template>
  <Tooltip :label="label" :should-focus-trigger="false" :prevent-opening="isDisabled" :position="tooltipPosition">
    <button
      :class="style['rte-icon-button-group__item']"
      type="button"
      :data-compact-spacing="isCompact"
      :data-first="isFirst"
      :data-last="isLast"
      :data-orientation="orientation"
      :aria-label="label"
      :aria-pressed="isActive"
      :disabled="isDisabled"
      :data-active="isActive"
      :data-appearance="appearance"
      :data-is-all-disabled="isGroupDisabled"
      @click="emit('click')"
    >
      <Icon :name="name" :size="isCompact ? 20 : 24" :appearance="isActive ? 'filled' : 'outlined'" />
    </button>
  </Tooltip>
</template>

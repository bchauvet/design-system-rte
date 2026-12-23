<script setup lang="ts">
import type { ButtonType } from "@design-system-rte/core/components/button/button.interface";
import type { IconButtonToggleProps as CoreIconButtonToggleProps } from "@design-system-rte/core/components/button/icon-button/icon-button.interface";
import { computed } from "vue";

import IconButton from "../iconButton/IconButton.vue";

interface IconButtonToggleProps extends Omit<CoreIconButtonToggleProps, "selected" | "showBadge" | "badgeSize"> {
  type?: ButtonType;
}

const { defaultSelected } = defineProps<IconButtonToggleProps>();

const emit = defineEmits<{ click: [event: MouseEvent] }>();

// The undefined default tells "not provided" from "not selected".
const selected = defineModel<boolean | undefined>("selected", { default: undefined });
const isSelected = computed(() => selected.value ?? defaultSelected);

function handleClick(event: MouseEvent) {
  event.preventDefault();
  selected.value = !isSelected.value;
  emit("click", event);
}
</script>

<template>
  <IconButton
    :name="name"
    :type="type"
    :size="size"
    :appearance="appearance"
    :hierarchy="hierarchy"
    :is-critical="isCritical"
    :is-reversed="isReversed"
    :icon-appearance="isSelected ? 'filled' : 'outlined'"
    :compact-spacing="compactSpacing"
    :disabled="disabled"
    :badge-content="badgeContent"
    :badge-count="badgeCount"
    :badge-icon="badgeIcon"
    :badge-type="badgeType"
    :aria-pressed="isSelected"
    @click="handleClick"
  />
</template>

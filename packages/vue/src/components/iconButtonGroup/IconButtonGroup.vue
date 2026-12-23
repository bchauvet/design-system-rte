<script setup lang="ts">
import type {
  IconButtonGroupSelectionMode,
  IconButtonItem,
} from "@design-system-rte/core/components/icon-button-group/icon-button-group.interface";
import {
  computedDividerStyle,
  computeNextIconButtonSelection,
  getIconButtonId,
  normalizeIconButtonSelection,
  validateIconButtonConfiguration,
  validateIconButtonSelection,
  validateSelectionShape,
} from "@design-system-rte/core/components/icon-button-group/icon-button-group.utils";
import type { TooltipProps } from "@design-system-rte/core/components/tooltip/tooltip.interface";
import { logWarn } from "@design-system-rte/core/utils/log-handlers";
import { computed, ref, watch, watchEffect, type CSSProperties } from "vue";

import style from "./IconButtonGroup.module.scss";
import IconButtonGroupItem from "./iconButtonGroupItem/IconButtonGroupItem.vue";

// Same props as IconButtonGroupProps in the core package. The Vue compiler does not support that
// union, which gives selectedId to the single modes and selectedIds to the multiple one.
interface IconButtonGroupProps {
  iconButtons: IconButtonItem[];
  selectionMode: IconButtonGroupSelectionMode;
  /** Selected button in the single modes, to bind with `v-model:selected-id`. */
  selectedId?: string | null;
  defaultSelectedId?: string | null;
  /** Selected buttons in the multiple mode, to bind with `v-model:selected-ids`. */
  selectedIds?: readonly string[];
  defaultSelectedIds?: readonly string[];
  isDisabled?: boolean;
  orientation?: "horizontal" | "vertical";
  tooltipPosition?: TooltipProps["position"];
  isCompact?: boolean;
  appearance?: "brand" | "neutral";
  ariaLabel?: string;
}

const {
  iconButtons,
  selectionMode,
  selectedId,
  defaultSelectedId,
  selectedIds,
  defaultSelectedIds,
  isDisabled,
  orientation = "horizontal",
  tooltipPosition = "top",
  appearance = "brand",
  ariaLabel,
} = defineProps<IconButtonGroupProps>();

const emit = defineEmits<{
  "update:selectedId": [selectedId: string | null];
  "update:selectedIds": [selectedIds: string[]];
}>();

const isMultiple = computed(() => selectionMode === "multiple");
const ids = computed(() => iconButtons.map(getIconButtonId));

const controlledSelection = computed(() => (isMultiple.value ? selectedIds : selectedId));
const defaultSelection = computed(() => (isMultiple.value ? defaultSelectedIds : defaultSelectedId));
const isControlled = computed(() => controlledSelection.value !== undefined);

function toIds(selection: string | null | readonly string[] | undefined): readonly string[] {
  if (selection === null || selection === undefined) {
    return [];
  }
  return typeof selection === "string" ? [selection] : selection;
}

// Without a controlled selection, the group keeps its own, limited to the existing buttons.
const internalIds = ref(toIds(defaultSelection.value));
const normalizedIds = computed(() =>
  normalizeIconButtonSelection({ ids: ids.value, selectedIds: internalIds.value, selectionMode }),
);
watch(
  [ids, () => selectionMode],
  () => {
    if (!isControlled.value) {
      internalIds.value = normalizedIds.value;
    }
  },
  { immediate: true },
);

const activeIds = computed(() => (isControlled.value ? toIds(controlledSelection.value) : normalizedIds.value));

const configurationIssue = computed(
  () =>
    validateIconButtonConfiguration(ids.value) ??
    validateSelectionShape({
      isControlled: isControlled.value,
      selectionMode,
      controlledSelection: controlledSelection.value,
    }) ??
    validateIconButtonSelection({ ids: ids.value, selectedIds: activeIds.value, selectionMode }),
);

watchEffect(() => {
  if (isControlled.value && defaultSelection.value !== undefined) {
    logWarn(
      "IconButtonGroup",
      isMultiple.value
        ? "Use selectedIds or defaultSelectedIds, not both. selectedIds takes precedence."
        : "Use selectedId or defaultSelectedId, not both. selectedId takes precedence.",
    );
  }
});
watchEffect(() => {
  if (configurationIssue.value) {
    logWarn("IconButtonGroup", configurationIssue.value);
  } else if (!ariaLabel?.trim()) {
    logWarn("IconButtonGroup", "Missing required aria-label for accessibility.");
  }
});

const resolvedTooltipPosition = computed(() =>
  orientation === "vertical" && tooltipPosition === "auto" ? "left" : tooltipPosition,
);

function isActive(index: number): boolean {
  return activeIds.value.includes(ids.value[index]);
}

function getDividerStyle(index: number): CSSProperties {
  return computedDividerStyle({
    isCurrentAndLastActive: isActive(index) && isActive(index + 1),
    isDisabled,
    appearance,
    orientation,
  }) as CSSProperties;
}

function handleClick(clickedId: string) {
  const nextIds = computeNextIconButtonSelection({
    ids: ids.value,
    selectedIds: activeIds.value,
    clickedId,
    selectionMode,
  });
  const isUnchanged = nextIds.length === activeIds.value.length && nextIds.every((id) => activeIds.value.includes(id));
  if (isUnchanged) {
    return;
  }

  if (!isControlled.value) {
    internalIds.value = nextIds;
  }
  if (isMultiple.value) {
    emit("update:selectedIds", nextIds);
  } else {
    emit("update:selectedId", nextIds[0] ?? null);
  }
}
</script>

<template>
  <div
    v-if="!configurationIssue"
    :class="style['rte-icon-button-group']"
    role="group"
    :data-is-disabled="isDisabled"
    :data-orientation="orientation"
    :data-compact-spacing="isCompact"
    :data-appearance="appearance"
    :aria-label="ariaLabel"
  >
    <template v-for="(button, index) in iconButtons" :key="ids[index]">
      <IconButtonGroupItem
        :name="button.name"
        :label="button.label"
        :appearance="appearance"
        :orientation="orientation"
        :tooltip-position="resolvedTooltipPosition"
        :is-active="isActive(index)"
        :is-first="index === 0"
        :is-last="index === iconButtons.length - 1"
        :is-compact="isCompact"
        :is-disabled="button.isDisabled || isDisabled"
        :is-group-disabled="isDisabled"
        @click="handleClick(ids[index])"
      />
      <div v-if="index < iconButtons.length - 1" :style="getDividerStyle(index)" />
    </template>
  </div>
</template>

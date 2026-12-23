<script setup lang="ts">
import { shouldDisplayBadge } from "@design-system-rte/core/components/badge/badge.utils";
import type { TabItemProps as CoreTabItemProps } from "@design-system-rte/core/components/tab/tab.interface";
import { getSegmentAriaLabel } from "@design-system-rte/core/components/utils/accessibility.utils";
import {
  ARROW_DOWN_KEY,
  ARROW_LEFT_KEY,
  ARROW_RIGHT_KEY,
  ARROW_UP_KEY,
} from "@design-system-rte/core/constants/keyboard/keyboard.constants";
import { logError } from "@design-system-rte/core/utils/log-handlers";
import { computed, ref, useTemplateRef, watchEffect, type CSSProperties } from "vue";

import Badge from "../../badge/Badge.vue";
import Icon from "../../icon/Icon.vue";

import style from "./TabItem.module.scss";

interface TabItemProps extends CoreTabItemProps {
  /** Only one tab of the list can be reached with the Tab key. */
  isFocusable: boolean;
}

defineOptions({ inheritAttrs: false });

const {
  id,
  label,
  ariaLabel,
  icon,
  isSelected,
  showBadge,
  badgeCount,
  badgeContent = "empty",
  badgeIcon,
  badgeType = "indicator",
  direction,
  disabled,
} = defineProps<TabItemProps>();

const emit = defineEmits<{
  click: [];
  navigate: [direction: "next" | "previous"];
}>();

const isBadgeRequested = computed(
  () =>
    showBadge ||
    (badgeContent === "number" && badgeCount !== undefined && badgeCount > 0) ||
    (badgeContent === "icon" && !!badgeIcon),
);
const hasBadge = computed(
  () => !disabled && shouldDisplayBadge({ showBadge: isBadgeRequested.value, badgeContent, badgeCount, badgeIcon }),
);
const resolvedAriaLabel = computed(() =>
  getSegmentAriaLabel({
    id,
    ariaLabel,
    labelText: label,
    icon,
    showBadge: isBadgeRequested.value,
    badgeCount,
    badgeContent,
    badgeIcon,
  }),
);

const hasAccessibleName = computed(() => !!label || !!ariaLabel);
watchEffect(() => {
  if (!hasAccessibleName.value) {
    logError("Tab", `Option with id "${id}" must have either a label or an ariaLabel if it's icon only.`);
  }
});

const button = useTemplateRef<HTMLButtonElement>("button");
const isHovered = ref(false);
const hoverIndicatorStyle = ref<CSSProperties>({});

function handleMouseEnter() {
  if (!button.value) {
    return;
  }
  isHovered.value = true;
  const { offsetLeft, offsetTop, offsetWidth, offsetHeight } = button.value;
  hoverIndicatorStyle.value =
    direction === "vertical"
      ? { left: 0, top: `${offsetTop}px`, height: `${offsetHeight}px` }
      : { left: `${offsetLeft}px`, top: `${offsetTop + offsetHeight}px`, width: `${offsetWidth}px` };
}

function handleClick() {
  if (!disabled && !isSelected) {
    isHovered.value = false;
    emit("click");
  }
}

function handleKeyDown(event: KeyboardEvent) {
  const [previousKey, nextKey] =
    direction === "vertical" ? [ARROW_UP_KEY, ARROW_DOWN_KEY] : [ARROW_LEFT_KEY, ARROW_RIGHT_KEY];
  if (event.key === previousKey || event.key === nextKey) {
    event.preventDefault();
    emit("navigate", event.key === nextKey ? "next" : "previous");
  }
}
</script>

<template>
  <template v-if="hasAccessibleName">
    <button
      :id="id"
      ref="button"
      type="button"
      :class="style.tabitem"
      role="tab"
      :aria-selected="isSelected"
      :aria-controls="panelId"
      :aria-disabled="disabled"
      :aria-label="resolvedAriaLabel"
      :tabindex="isFocusable ? 0 : -1"
      :data-selected="isSelected"
      :data-disabled="disabled"
      :data-direction="direction"
      :data-inverted="inverted"
      :data-compact-spacing="compactSpacing"
      v-bind="$attrs"
      @click="handleClick"
      @keydown="handleKeyDown"
      @mouseenter="handleMouseEnter"
      @mouseleave="isHovered = false"
    >
      <Icon v-if="icon" :name="icon" :appearance="isSelected ? 'filled' : 'outlined'" />
      <span v-if="label">{{ label }}</span>
      <Badge v-if="hasBadge" :count="badgeCount" :content="badgeContent" :icon="badgeIcon" :badge-type="badgeType" />
    </button>
    <span
      :data-disabled="disabled"
      :class="style['segment-hover-indicator']"
      :style="{ ...hoverIndicatorStyle, opacity: isHovered && !isSelected ? 1 : 0 }"
    />
  </template>
</template>

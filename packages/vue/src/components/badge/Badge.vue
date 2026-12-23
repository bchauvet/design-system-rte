<script setup lang="ts">
import type { BadgeProps } from "@design-system-rte/core/components/badge/badge.interface";
import {
  getBadgeIconSize,
  getDisplayCount,
  getShowBadge,
  getShowIcon,
  getShowText,
} from "@design-system-rte/core/components/badge/badge.utils";
import { computed, watchEffect } from "vue";

import Icon from "../icon/Icon.vue";
import { isValidIconName } from "../icon/IconMap";

import style from "./Badge.module.scss";

const {
  badgeType = "brand",
  size = "m",
  content = "number",
  count,
  icon = "notification",
  withPlusSign,
} = defineProps<BadgeProps>();

const slots = defineSlots<{
  /** Element the badge is placed on. Without it, the badge stands alone. */
  default?(): unknown;
}>();

const hasValidContent = computed(() => content !== "icon" || isValidIconName(icon));
const iconSize = computed(() => getBadgeIconSize(size));
const showIcon = computed(() => getShowIcon({ size, content, iconSize: iconSize.value }));
const showText = computed(() => getShowText({ size, content, count }));
const showBadge = computed(() => getShowBadge({ size, content, count, iconSize: iconSize.value }));
const displayCount = computed(() => getDisplayCount(count));
const countOverflow = computed(() => showText.value && displayCount.value.length > 2);

watchEffect(() => {
  if (!hasValidContent.value) {
    console.warn(`Badge: Invalid icon name "${icon}". Please use a valid icon key.`);
  }
});
</script>

<template>
  <div :class="style.badgeContainer">
    <div
      v-if="hasValidContent"
      :data-simple-badge="slots.default ? undefined : 'true'"
      :data-badge-type="badgeType"
      :data-size="size"
      data-testid="badge"
      :class="[style.badge, { [style.hidden]: !showBadge, [style.countOverflow]: countOverflow }]"
    >
      <Icon v-if="showIcon" :name="icon" :class="style.icon" :size="iconSize" />
      <span v-if="showText" :class="style.count">{{ withPlusSign ? "+" : "" }}{{ displayCount }}</span>
    </div>
    <slot />
  </div>
</template>

<script setup lang="ts">
import type { NavItemProps } from "@design-system-rte/core/components/side-nav/nav-item/nav-item.interface";
import {
  getCollapsedSideNavBadgeType,
  getNavItemLabelIconSize,
  shouldDisplaySideNavBadge,
} from "@design-system-rte/core/components/side-nav/nav-item/nav-item.utils";
import { computed } from "vue";

import Badge from "../../badge/Badge.vue";
import { PassThrough } from "../../button/button-badge";
import Icon from "../../icon/Icon.vue";

const { item, isCollapsed, isNested } = defineProps<{
  item: NavItemProps;
  isCollapsed: boolean;
  isNested: boolean;
  iconClass: string;
}>();

// The badge becomes a dot on the icon when the navigation is collapsed.
const badgeProps = computed(() =>
  isCollapsed && item.badge && shouldDisplaySideNavBadge(item.badge)
    ? { badgeType: getCollapsedSideNavBadgeType(item.badge), size: "xs" as const, content: "empty" as const }
    : undefined,
);
</script>

<template>
  <component
    :is="badgeProps ? Badge : PassThrough"
    v-if="item.icon && item.hasLeadingIcon !== false"
    v-bind="badgeProps"
  >
    <Icon :name="item.icon" :class="iconClass" :size="getNavItemLabelIconSize(isNested, isCollapsed)" />
  </component>
  <span v-if="!isCollapsed">{{ item.label }}</span>
</template>

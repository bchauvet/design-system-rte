<script setup lang="ts">
import { shouldDisplayBadge } from "@design-system-rte/core/components/badge/badge.utils";
import type { BreadcrumbItemProps } from "@design-system-rte/core/components/breadcrumbs/breadcrumbs.interface";
import { computed } from "vue";

import Badge from "../../badge/Badge.vue";
import { PassThrough } from "../../button/button-badge";
import Link from "../../link/Link.vue";
import Tooltip from "../../tooltip/Tooltip.vue";

import style from "./BreadcrumbItem.module.scss";

const { item, breadcrumbItemMaxWidth } = defineProps<{
  item: BreadcrumbItemProps;
  isLast: boolean;
  breadcrumbItemMaxWidth?: number;
}>();

const maxWidth = computed(() => (breadcrumbItemMaxWidth ? `${breadcrumbItemMaxWidth}px` : undefined));
const tooltipProps = computed(
  () =>
    maxWidth.value && {
      label: item.label,
      position: "bottom" as const,
      showOnEllipsis: true,
      shouldFocusTrigger: false,
      triggerStyles: { maxWidth: maxWidth.value, minWidth: 0, overflow: "hidden" },
    },
);
const hasBadge = computed(() => shouldDisplayBadge({ ...item, showBadge: !!item.showBadge }));
</script>

<template>
  <div :class="style.breadcrumbItem">
    <component :is="tooltipProps ? Tooltip : PassThrough" v-bind="tooltipProps || undefined">
      <a v-if="isLast" role="link" :aria-label="item.label" aria-current="page" tabindex="0" :style="{ maxWidth }">
        {{ item.label }}
      </a>
      <Link
        v-else
        :href="item.link"
        :label="item.label"
        subtle
        :style="{ color: 'var(--content-tertiary)', maxWidth }"
      />
    </component>
    <Badge
      v-if="hasBadge"
      :count="item.badgeCount"
      :content="item.badgeContent"
      :icon="item.badgeIcon"
      :badge-type="item.badgeType"
      :size="item.badgeSize"
    />
  </div>
</template>

<script setup lang="ts">
import type { BadgeProps } from "@design-system-rte/core/components/badge/badge.interface";
import { shouldDisplaySideNavBadge } from "@design-system-rte/core/components/side-nav/nav-item/nav-item.utils";

import Badge from "../../badge/Badge.vue";

defineProps<{ badge?: BadgeProps }>();
</script>

<template>
  <Badge
    v-if="badge && shouldDisplaySideNavBadge(badge)"
    :badge-type="badge.badgeType"
    :size="badge.size"
    :content="badge.content"
    :count="badge.count"
    :icon="badge.icon"
  />
</template>

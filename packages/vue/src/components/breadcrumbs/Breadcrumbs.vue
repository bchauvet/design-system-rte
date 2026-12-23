<script setup lang="ts">
import { shouldDisplayBadge } from "@design-system-rte/core/components/badge/badge.utils";
import {
  BREADCRUMBS_DEFAULT_ARIA_LABEL,
  BREADCRUMBS_MORE_ITEMS_ARIA_LABEL,
} from "@design-system-rte/core/components/breadcrumbs/breadcrumbs.constants";
import type { BreadcrumbsProps } from "@design-system-rte/core/components/breadcrumbs/breadcrumbs.interface";
import {
  getBreadcrumbsTruncatedItems,
  shouldTruncateBreadcrumbs,
} from "@design-system-rte/core/components/breadcrumbs/breadcrumbs.utils";
import { computed, ref } from "vue";

import Badge from "../badge/Badge.vue";
import Dropdown from "../dropdown/Dropdown.vue";
import DropdownItem from "../dropdown/dropdownItem/DropdownItem.vue";
import IconButton from "../iconButton/IconButton.vue";

import BreadcrumbItem from "./breadcrumbItem/BreadcrumbItem.vue";
import style from "./Breadcrumbs.module.scss";

const {
  items,
  ariaLabel = BREADCRUMBS_DEFAULT_ARIA_LABEL,
  showBadge,
  badgeContent,
  badgeCount,
  badgeIcon,
} = defineProps<BreadcrumbsProps>();

const isMenuOpen = ref(false);

// The items between the first one and the last two are moved to a menu.
const truncation = computed(() => (shouldTruncateBreadcrumbs(items) ? getBreadcrumbsTruncatedItems(items) : undefined));
const visibleItems = computed(() =>
  truncation.value ? [truncation.value.root, ...truncation.value.remaining] : items,
);
const hasMenuBadge = computed(() =>
  shouldDisplayBadge({ showBadge: !!showBadge, badgeContent, badgeCount, badgeIcon }),
);
</script>

<template>
  <nav
    :class="truncation ? [style.breadcrumbsContainer, style.truncated] : style.breadcrumbsBadge"
    :aria-label="ariaLabel"
  >
    <template v-for="(item, index) in visibleItems" :key="item.label + index">
      <BreadcrumbItem
        :item="item"
        :is-last="index === visibleItems.length - 1"
        :breadcrumb-item-max-width="breadcrumbItemMaxWidth"
      />
      <span v-if="index < visibleItems.length - 1" aria-hidden="true" :class="style.separator">/</span>
      <template v-if="index === 0 && truncation">
        <span :class="style.breadcrumbItem">
          <Dropdown v-model:is-open="isMenuOpen" :offset="8">
            <template #trigger>
              <div style="display: flex; align-items: center; gap: 4px">
                <IconButton
                  name="more-horiz"
                  appearance="neutral"
                  hierarchy="transparent"
                  compact-spacing
                  :aria-label="BREADCRUMBS_MORE_ITEMS_ARIA_LABEL"
                  aria-haspopup="menu"
                  :aria-expanded="isMenuOpen"
                  @click="isMenuOpen = !isMenuOpen"
                />
                <Badge
                  v-if="hasMenuBadge"
                  :count="badgeCount"
                  :content="badgeContent"
                  :icon="badgeIcon"
                  :badge-type="badgeType"
                  :size="badgeSize"
                />
              </div>
            </template>
            <DropdownItem
              v-for="(hiddenItem, hiddenIndex) in truncation.truncated"
              :key="hiddenItem.label + hiddenIndex"
              :label="hiddenItem.label"
              :href="hiddenItem.link"
              :show-badge="hiddenItem.showBadge"
              :badge-count="hiddenItem.badgeCount"
              :badge-content="hiddenItem.badgeContent"
              :badge-icon="hiddenItem.badgeIcon"
              :badge-type="hiddenItem.badgeType"
              :badge-size="hiddenItem.badgeSize"
            />
          </Dropdown>
        </span>
        <span aria-hidden="true" :class="style.separator">/</span>
      </template>
    </template>
  </nav>
</template>

<script setup lang="ts">
import {
  getPaginationPageLabel,
  PAGINATION_DEFAULT_ARIA_LABEL,
  PAGINATION_GO_TO_FIRST_LABEL,
  PAGINATION_GO_TO_LAST_LABEL,
  PAGINATION_GO_TO_NEXT_LABEL,
  PAGINATION_GO_TO_PREV_LABEL,
} from "@design-system-rte/core/components/pagination/pagination.constants";
import type { PaginationProps } from "@design-system-rte/core/components/pagination/pagination.interface";
import { getPaginationItems } from "@design-system-rte/core/components/pagination/pagination.utils";
import { computed } from "vue";

import Icon from "../icon/Icon.vue";

import style from "./Pagination.module.scss";

const NAV_ICON_SIZE = 16;

const {
  appearance = "neutral",
  totalPages,
  hasGoToFirst = true,
  hasGoToPrev = true,
  hasGoToNext = true,
  hasGoToLast = true,
  ariaLabel = PAGINATION_DEFAULT_ARIA_LABEL,
} = defineProps<Omit<PaginationProps, "activePage">>();

const activePage = defineModel<number>("activePage", { required: true });

const items = computed(() => getPaginationItems(activePage.value, totalPages));

const previousControls = computed(() =>
  [
    { id: "first", isShown: hasGoToFirst, icon: "first-page", label: PAGINATION_GO_TO_FIRST_LABEL, page: 1 },
    {
      id: "prev",
      isShown: hasGoToPrev,
      icon: "arrow-chevron-left",
      label: PAGINATION_GO_TO_PREV_LABEL,
      page: activePage.value - 1,
    },
  ].filter(({ isShown }) => isShown),
);
const nextControls = computed(() =>
  [
    {
      id: "next",
      isShown: hasGoToNext,
      icon: "arrow-chevron-right",
      label: PAGINATION_GO_TO_NEXT_LABEL,
      page: activePage.value + 1,
    },
    { id: "last", isShown: hasGoToLast, icon: "last-page", label: PAGINATION_GO_TO_LAST_LABEL, page: totalPages },
  ].filter(({ isShown }) => isShown),
);

// "true" or absent, never "false", as in React.
const isPreviousDisabled = computed(() => activePage.value <= 1 || undefined);
const isNextDisabled = computed(() => activePage.value >= totalPages || undefined);

function navigateToPage(page: number) {
  if (page >= 1 && page <= totalPages && page !== activePage.value) {
    activePage.value = page;
  }
}
</script>

<template>
  <nav
    v-if="totalPages > 1"
    :class="style['rte-pagination']"
    data-testid="pagination"
    :data-appearance="appearance"
    :aria-label="ariaLabel"
  >
    <button
      v-for="control in previousControls"
      :key="control.id"
      type="button"
      :class="style['rte-pagination-nav-control']"
      :data-testid="`pagination-go-to-${control.id}`"
      :aria-disabled="isPreviousDisabled"
      :data-disabled="isPreviousDisabled"
      :aria-label="control.label"
      @click="navigateToPage(control.page)"
    >
      <Icon :name="control.icon" appearance="filled" :size="NAV_ICON_SIZE" />
    </button>

    <div :class="style['rte-pagination-pages']">
      <template v-for="(item, index) in items" :key="item.type === 'page' ? `page-${item.page}` : `ellipsis-${index}`">
        <button
          v-if="item.type === 'page'"
          type="button"
          :class="style['rte-pagination-page']"
          :aria-current="item.page === activePage ? 'page' : undefined"
          :data-active="item.page === activePage || undefined"
          :aria-label="getPaginationPageLabel(item.page)"
          :data-testid="`pagination-page-${item.page}`"
          @click="navigateToPage(item.page)"
        >
          {{ item.page }}
        </button>
        <span v-else :class="style['rte-pagination-ellipsis']" aria-hidden="true">...</span>
      </template>
    </div>

    <button
      v-for="control in nextControls"
      :key="control.id"
      type="button"
      :class="style['rte-pagination-nav-control']"
      :data-testid="`pagination-go-to-${control.id}`"
      :aria-disabled="isNextDisabled"
      :data-disabled="isNextDisabled"
      :aria-label="control.label"
      @click="navigateToPage(control.page)"
    >
      <Icon :name="control.icon" appearance="filled" :size="NAV_ICON_SIZE" />
    </button>
  </nav>
</template>

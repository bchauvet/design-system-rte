<script setup lang="ts">
import { prefersReducedMotion } from "@design-system-rte/core/common/animation";
import type { TabProps as CoreTabProps } from "@design-system-rte/core/components/tab/tab.interface";
import { scrollToSelectedTab } from "@design-system-rte/core/components/tab/tab.utils";
import { computed, ref, useId, useTemplateRef, watch } from "vue";

import { toIndicatorStyle, useSelectedIndicator } from "../../composables/useSelectedIndicator";
import Badge from "../badge/Badge.vue";
import Dropdown from "../dropdown/Dropdown.vue";
import DropdownItem from "../dropdown/dropdownItem/DropdownItem.vue";
import Icon from "../icon/Icon.vue";
import IconButton from "../iconButton/IconButton.vue";

import style from "./Tab.module.scss";
import TabItem from "./tabitem/TabItem.vue";

// disabled has no effect on the React component either.
interface TabProps extends Omit<CoreTabProps, "selectedTabId" | "disabled"> {
  ariaLabel?: string;
  ariaLabelledby?: string;
}

const SCROLL_STEP = 300;
const DROPDOWN_CHEVRON_WIDTH = 32;

defineOptions({ inheritAttrs: false });

const { options, direction = "horizontal", alignment = "start", overflowType = "scrollable" } = defineProps<TabProps>();

const selectedTabId = defineModel<string>("selectedTabId");

const container = useTemplateRef<HTMLDivElement>("container");
const dropdownId = `tab-dropdown-${useId()}`;
const isDropdownOpen = ref(false);

const enabledOptions = computed(() => options.filter(({ disabled }) => !disabled));
const selectedOption = computed(() => options.find(({ id }) => id === selectedTabId.value) ?? enabledOptions.value[0]);
const focusableTabId = computed(
  () => (selectedOption.value?.disabled ? enabledOptions.value[0] : selectedOption.value)?.id,
);

// Without a valid selection, the first tab that can be selected is.
watch(
  selectedOption,
  (option) => {
    if (option && option.id !== selectedTabId.value) {
      selectedTabId.value = option.id;
    }
  },
  { immediate: true },
);

const overflow = ref({ start: false, end: false });
const isScrollable = computed(() => overflow.value.start || overflow.value.end);
const isDropdown = computed(() => isScrollable.value && direction === "horizontal" && overflowType === "dropdown");

function updateOverflow() {
  if (!container.value) {
    return;
  }
  const { scrollLeft, scrollWidth, clientWidth, scrollTop, scrollHeight, clientHeight } = container.value;
  overflow.value = {
    start: scrollLeft > 0 || scrollTop > 0,
    end: scrollWidth - clientWidth - scrollLeft > 0 || scrollHeight - clientHeight - scrollTop > 0,
  };
}

watch(
  [container, () => options, () => direction],
  ([element], _, onCleanup) => {
    if (!element) {
      return;
    }
    updateOverflow();
    const resizeObserver = new ResizeObserver(updateOverflow);
    resizeObserver.observe(element);
    onCleanup(() => resizeObserver.disconnect());
  },
  { flush: "post" },
);

const { indicator } = useSelectedIndicator(
  container,
  () => selectedTabId.value,
  () => (direction === "horizontal" ? "bottom" : "left"),
);
const indicatorStyle = computed(() =>
  toIndicatorStyle(
    isDropdown.value
      ? { ...indicator.value, left: 0, width: (indicator.value.width ?? 0) + DROPDOWN_CHEVRON_WIDTH }
      : indicator.value,
  ),
);

function findTab(id: string): HTMLElement | null {
  return container.value?.querySelector<HTMLElement>(`#${CSS.escape(id)}`) ?? null;
}

function selectTab(id: string) {
  selectedTabId.value = id;
  const tab = findTab(id);
  if (container.value && tab && !isDropdown.value) {
    scrollToSelectedTab(tab, container.value, direction);
  }
}

function handleNavigate(fromId: string, navigationDirection: "next" | "previous") {
  const ids = enabledOptions.value.map(({ id }) => id);
  const step = navigationDirection === "next" ? 1 : -1;
  const nextId = ids[(ids.indexOf(fromId) + step + ids.length) % ids.length];
  if (nextId === undefined) {
    return;
  }
  findTab(nextId)?.focus();
  if (nextId !== selectedTabId.value) {
    selectTab(nextId);
  }
}

function scrollTabs(step: number) {
  container.value?.scrollBy({
    [direction === "horizontal" ? "left" : "top"]: step,
    behavior: prefersReducedMotion() ? "auto" : "smooth",
  });
}
</script>

<template>
  <div :class="style['tab-container']" :data-direction="direction">
    <div
      :class="style['tab-border-vertical']"
      aria-hidden="true"
      :data-direction="direction"
      :data-compact-spacing="compactSpacing"
      :data-scrollable="(isScrollable && overflowType === 'scrollable') || undefined"
    />
    <div
      :style="{
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        flexDirection: direction === 'horizontal' ? 'row' : 'column',
      }"
    >
      <IconButton
        v-if="isScrollable && !isDropdown"
        :name="direction === 'horizontal' ? 'arrow-chevron-left' : 'arrow-chevron-up'"
        aria-label="Voir les onglets précédents"
        hierarchy="transparent"
        tabindex="-1"
        :style="{ zIndex: 11, opacity: overflow.start ? 1 : 0, pointerEvents: overflow.start ? 'auto' : 'none' }"
        @click="scrollTabs(-SCROLL_STEP)"
      />
      <div
        ref="container"
        :role="isDropdown ? undefined : 'tablist'"
        :class="style.tab"
        :data-alignment="isScrollable ? 'start' : alignment"
        :data-direction="direction"
        :aria-orientation="isDropdown ? undefined : direction"
        :aria-label="isDropdown ? undefined : ariaLabel"
        :aria-labelledby="isDropdown ? undefined : ariaLabelledby"
        :data-overflow-type="overflowType"
        v-bind="$attrs"
        @scroll="updateOverflow"
      >
        <div :class="style['tab-selected-indicator']" :style="indicatorStyle" />
        <Dropdown
          v-if="isDropdown && selectedOption"
          v-model:is-open="isDropdownOpen"
          :dropdown-id="dropdownId"
          :offset="10"
        >
          <template #trigger>
            <div :class="style['tab-dropdown-layout']">
              <div
                role="tablist"
                :class="style['tab-dropdown-tablist']"
                :aria-label="ariaLabel"
                :aria-labelledby="ariaLabelledby"
                :aria-orientation="direction"
              >
                <div
                  :class="style['tab-dropdown-button']"
                  role="tab"
                  aria-selected="true"
                  :aria-controls="selectedOption.panelId"
                  :aria-label="selectedOption.ariaLabel ?? selectedOption.label"
                  :data-inverted="inverted"
                >
                  <Icon v-if="selectedOption.icon" :name="selectedOption.icon" appearance="filled" />
                  <div v-if="selectedOption.label" style="flex-shrink: 0">{{ selectedOption.label }}</div>
                  <Badge
                    v-if="selectedOption.badgeContent === 'number' && (selectedOption.badgeCount ?? 0) > 0"
                    content="number"
                    :badge-type="selectedOption.badgeType"
                    :count="selectedOption.badgeCount"
                  />
                </div>
              </div>
              <IconButton
                aria-label="Afficher les onglets"
                appearance="neutral"
                hierarchy="transparent"
                :style="{ flexShrink: 0, marginBottom: 0, padding: 0, height: '24px' }"
                aria-haspopup="menu"
                :aria-expanded="isDropdownOpen"
                :name="isDropdownOpen ? 'arrow-chevron-up' : 'arrow-chevron-down'"
                @click="isDropdownOpen = !isDropdownOpen"
              />
            </div>
          </template>
          <template v-for="option in options" :key="option.id">
            <DropdownItem
              v-if="option.id !== selectedTabId"
              :label="option.label ?? option.ariaLabel"
              :disabled="option.disabled"
              :left-icon="option.icon"
              show-badge
              :badge-count="option.badgeCount"
              :badge-content="option.badgeContent"
              :badge-icon="option.badgeIcon"
              :badge-type="option.badgeType"
              @click="selectTab(option.id)"
            />
          </template>
        </Dropdown>
        <TabItem
          v-for="option in options"
          :key="option.id"
          :compact-spacing="compactSpacing"
          :direction="direction"
          :inverted="inverted"
          v-bind="option"
          :is-selected="option.id === selectedTabId"
          :is-focusable="option.id === focusableTabId"
          :data-hidden="isDropdown"
          @click="selectTab(option.id)"
          @navigate="handleNavigate(option.id, $event)"
        />
      </div>
      <IconButton
        v-if="isScrollable && !isDropdown"
        :name="direction === 'horizontal' ? 'arrow-chevron-right' : 'arrow-chevron-down'"
        aria-label="Voir les onglets suivants"
        hierarchy="transparent"
        tabindex="-1"
        :style="{ zIndex: 11, opacity: overflow.end ? 1 : 0, pointerEvents: overflow.end ? 'auto' : 'none' }"
        @click="scrollTabs(SCROLL_STEP)"
      />
    </div>
    <div
      :class="style['tab-border-horizontal']"
      aria-hidden="true"
      :data-direction="direction"
      :data-compact-spacing="compactSpacing"
      :data-scrollable="(isScrollable && overflowType === 'scrollable') || undefined"
    />
  </div>
</template>

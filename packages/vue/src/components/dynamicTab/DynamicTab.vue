<script setup lang="ts">
import { prefersReducedMotion } from "@design-system-rte/core/common/animation";
import type {
  DynamicTabItemOption,
  DynamicTabProps as CoreDynamicTabProps,
} from "@design-system-rte/core/components/dynamic-tab/dynamic-tab.interface";
import {
  buildNewTab,
  captureTabPositions,
  computeVisibleTabCount,
  ensureSelectedTabVisible,
  formatHiddenTabsLabel,
  getAdjacentTabIndex,
  getReorderIndex,
  getSelectedTabIdAfterClose,
  playFlipReorderAnimation,
  removeTab,
  reorderOptionsSlice,
  updateTabTitle,
  type TabDirection,
} from "@design-system-rte/core/components/dynamic-tab/dynamic-tab.utils";
import {
  ARROW_LEFT_KEY,
  ARROW_RIGHT_KEY,
  ENTER_KEY,
  ESCAPE_KEY,
  SPACE_KEY,
} from "@design-system-rte/core/constants/keyboard/keyboard.constants";
import type { Plugins } from "@dnd-kit/abstract";
import { Accessibility, type DragEndEvent } from "@dnd-kit/dom";
import { DragDropProvider, PointerSensor } from "@dnd-kit/vue";
import { isSortable } from "@dnd-kit/vue/sortable";
import { computed, nextTick, ref, useId, useTemplateRef, watch } from "vue";

import { toIndicatorStyle, useSelectedIndicator } from "../../composables/useSelectedIndicator";
import Dropdown from "../dropdown/Dropdown.vue";
import DropdownItem from "../dropdown/dropdownItem/DropdownItem.vue";
import Icon from "../icon/Icon.vue";

import style from "./DynamicTab.module.scss";
import DynamicTabItem from "./dynamicTabItem/DynamicTabItem.vue";

type DynamicTabCallback = "onChangeActiveTab" | "onUpdateTabs";

const {
  id = "dynamic-tab",
  appearance = "neutral",
  newTabConfig,
  isClosable = true,
  isEditable = true,
} = defineProps<Omit<CoreDynamicTabProps, "options" | "selectedTabId" | DynamicTabCallback>>();

const options = defineModel<DynamicTabItemOption[]>("options", { required: true });
const selectedTabId = defineModel<string>("selectedTabId");

const container = useTemplateRef<HTMLDivElement>("container");
const list = useTemplateRef<HTMLUListElement>("list");
const moreButton = useTemplateRef<HTMLButtonElement>("moreButton");
const listId = `${id}-list-${useId()}`;
const isMoreMenuOpen = ref(false);

const { indicator } = useSelectedIndicator(
  container,
  () => selectedTabId.value,
  () => "bottom",
);

const containerWidth = ref(0);
watch(
  container,
  (element, _, onCleanup) => {
    if (!element) {
      return;
    }
    const updateWidth = () => {
      containerWidth.value = element.offsetWidth;
    };
    const resizeObserver = new ResizeObserver(updateWidth);
    updateWidth();
    resizeObserver.observe(element);
    onCleanup(() => resizeObserver.disconnect());
  },
  { flush: "post" },
);

const maxVisibleTabs = computed(
  () => computeVisibleTabCount(containerWidth.value, options.value.length).maxVisibleTabs,
);
const visibleOptions = computed(() => options.value.slice(0, maxVisibleTabs.value));
const hiddenOptions = computed(() => options.value.slice(maxVisibleTabs.value));

/** A hidden tab takes the place of the last visible one when it is selected. */
function showTab(tabId: string | undefined) {
  if (hiddenOptions.value.some((option) => option.id === tabId)) {
    options.value = ensureSelectedTabVisible(options.value, tabId, maxVisibleTabs.value);
  }
}

watch([options, selectedTabId, maxVisibleTabs], () => showTab(selectedTabId.value), { flush: "post" });

/** Only called after an action of the user, so as not to take the focus from the rest of the page. */
async function focusTab(tabId: string | undefined) {
  await nextTick();
  const tabs = Array.from(list.value?.querySelectorAll<HTMLElement>("[role='tab']") ?? []);
  tabs.find((tab) => tab.dataset.tabId === tabId)?.focus();
}

function selectTab(tabId: string) {
  if (tabId !== selectedTabId.value) {
    selectedTabId.value = tabId;
  }
}

function selectAndFocusTab(tabId: string) {
  showTab(tabId);
  selectTab(tabId);
  focusTab(tabId);
}

function addTab() {
  const newTab = buildNewTab(newTabConfig, options.value);
  if (!newTab) {
    console.warn("No new tab configuration provided or invalid configuration.");
    return;
  }
  isMoreMenuOpen.value = false;
  options.value = [...options.value, newTab];
  selectAndFocusTab(newTab.id);
}

function closeTab(tabId: string) {
  const nextSelectedTabId =
    tabId === selectedTabId.value ? getSelectedTabIdAfterClose(options.value, tabId) : selectedTabId.value;
  options.value = removeTab(options.value, tabId);
  if (nextSelectedTabId) {
    selectAndFocusTab(nextSelectedTabId);
  }
}

function renameTab(tabId: string, title: string) {
  options.value = updateTabTitle(options.value, tabId, title);
}

// A tab is moved with the pointer, or with the arrow keys after pressing Space.
const isDragging = ref(false);
const optionsBeforeMove = ref<DynamicTabItemOption[]>();
const isMovingWithKeyboard = computed(() => optionsBeforeMove.value !== undefined);
let isReordering = false;

// The instructions of the library are in English and describe its own keyboard sensor.
const getDragPlugins = (defaults: Plugins): Plugins => defaults.filter((plugin) => plugin !== Accessibility);

function handleDragEnd({ operation, canceled }: DragEndEvent) {
  isDragging.value = false;
  const { source } = operation;
  if (!canceled && isSortable(source) && source.initialIndex !== source.index) {
    options.value = reorderOptionsSlice(options.value, source.initialIndex, source.index, visibleOptions.value.length);
  }
}

async function moveTab(tabId: string, direction: TabDirection) {
  const index = visibleOptions.value.findIndex((option) => option.id === tabId);
  const nextIndex = getReorderIndex(index, direction, visibleOptions.value.length);
  if (nextIndex === null || !list.value) {
    return;
  }

  // Moving the element makes it lose the focus for a moment.
  isReordering = true;
  const previousPositions = captureTabPositions(list.value);
  options.value = reorderOptionsSlice(options.value, index, nextIndex, visibleOptions.value.length);
  await focusTab(tabId);
  isReordering = false;
  if (!prefersReducedMotion()) {
    playFlipReorderAnimation(list.value, previousPositions);
  }
}

function stopMoving() {
  if (!isReordering) {
    optionsBeforeMove.value = undefined;
  }
}

async function cancelMove(tabId: string) {
  if (optionsBeforeMove.value) {
    isReordering = true;
    options.value = optionsBeforeMove.value;
    await focusTab(tabId);
    isReordering = false;
    stopMoving();
  }
}

function handleKeyDown(event: KeyboardEvent) {
  // The title and the close button of a tab have their own keys.
  const tabId = (event.target as HTMLElement).dataset.tabId;
  if (!tabId) {
    return;
  }

  if (event.key === ARROW_LEFT_KEY || event.key === ARROW_RIGHT_KEY) {
    event.preventDefault();
    const direction = event.key === ARROW_RIGHT_KEY ? "next" : "previous";
    if (isMovingWithKeyboard.value) {
      moveTab(tabId, direction);
    } else {
      const index = visibleOptions.value.findIndex((option) => option.id === tabId);
      selectAndFocusTab(visibleOptions.value[getAdjacentTabIndex(index, direction, visibleOptions.value.length)].id);
    }
  } else if (event.key === SPACE_KEY) {
    event.preventDefault();
    optionsBeforeMove.value = isMovingWithKeyboard.value ? undefined : options.value;
  } else if (event.key === ENTER_KEY) {
    stopMoving();
  } else if (event.key === ESCAPE_KEY && isMovingWithKeyboard.value) {
    event.stopPropagation();
    cancelMove(tabId);
  }
}
</script>

<template>
  <div ref="container" :class="style['rte-dynamic-tab']" :data-appearance="appearance">
    <div
      v-if="options.length > 0"
      :class="style['rte-dynamic-tab__indicator']"
      :style="{ ...toIndicatorStyle(indicator), visibility: isDragging || isMovingWithKeyboard ? 'hidden' : 'visible' }"
    />
    <DragDropProvider
      :plugins="getDragPlugins"
      :sensors="[PointerSensor]"
      @before-drag-start="isDragging = true"
      @drag-end="handleDragEnd"
    >
      <ul
        :id="listId"
        ref="list"
        :class="style['rte-dynamic-tab__list']"
        role="tablist"
        @keydown="handleKeyDown"
        @focusout="stopMoving"
      >
        <DynamicTabItem
          v-for="(option, index) in visibleOptions"
          :id="option.id"
          :key="option.id"
          :index="index"
          :title="option.title"
          :appearance="appearance"
          :is-active="option.id === selectedTabId"
          :compact-spacing="compactSpacing"
          :is-editable="isEditable"
          :is-closable="isClosable"
          :icon-name="iconName"
          :badge-content="option.badgeContent"
          :badge-count="option.badgeCount"
          :badge-icon="option.badgeIcon"
          :badge-type="option.badgeType"
          @select="selectTab(option.id)"
          @close="closeTab(option.id)"
          @rename="renameTab(option.id, $event)"
        />
      </ul>
      <div :class="style['rte-dynamic-tab__more-menu-container']">
        <Dropdown
          v-model:is-open="isMoreMenuOpen"
          :offset="8"
          :style="{
            width: `${moreButton?.offsetWidth ?? 0}px`,
            visibility: hiddenOptions.length ? 'visible' : 'hidden',
          }"
        >
          <template #trigger>
            <button
              ref="moreButton"
              type="button"
              :class="style['rte-dynamic-tab__more-menu']"
              :data-appearance="appearance"
              :data-compact-spacing="compactSpacing"
              :data-overflow="hiddenOptions.length > 0"
              aria-haspopup="menu"
              :aria-expanded="isMoreMenuOpen"
              @click="isMoreMenuOpen = !isMoreMenuOpen"
            >
              <span :class="style['rte-dynamic-tab__more-menu__text']">
                {{ formatHiddenTabsLabel(hiddenOptions.length) }}
              </span>
              <Icon :name="isMoreMenuOpen ? 'arrow-chevron-up' : 'arrow-chevron-down'" />
            </button>
            <button
              type="button"
              :class="style['rte-dynamic-tab__add-button']"
              :data-appearance="appearance"
              :data-compact-spacing="compactSpacing"
              aria-label="Ajouter un onglet"
              @click="addTab"
            >
              <Icon name="add" />
            </button>
          </template>
          <DropdownItem
            v-for="option in hiddenOptions"
            :key="option.id"
            :label="option.title"
            @click="selectAndFocusTab(option.id)"
          />
        </Dropdown>
      </div>
    </DragDropProvider>
  </div>
</template>

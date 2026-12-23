<script setup lang="ts">
import { waitForNextFrame } from "@design-system-rte/core/common/animation";
import type { BadgeHolderProps } from "@design-system-rte/core/components/badge/badge.interface";
import type { DynamicTabAppearance } from "@design-system-rte/core/components/dynamic-tab/dynamic-tab.interface";
import {
  computeTabItemDisplayState,
  resolveCommittedTitle,
} from "@design-system-rte/core/components/dynamic-tab/dynamic-tab.utils";
import { ENTER_KEY, ESCAPE_KEY, SPACE_KEY } from "@design-system-rte/core/constants/keyboard/keyboard.constants";
import { getTextWidth } from "@design-system-rte/core/utils/string.utils";
import { RestrictToHorizontalAxis } from "@dnd-kit/abstract/modifiers";
import { useSortable } from "@dnd-kit/vue/sortable";
import { computed, nextTick, onBeforeUnmount, onMounted, ref, useTemplateRef } from "vue";

import Badge from "../../badge/Badge.vue";
import Icon from "../../icon/Icon.vue";
import { isValidIconName } from "../../icon/IconMap";

import style from "./DynamicTabItem.module.scss";

interface DynamicTabItemProps extends Omit<BadgeHolderProps, "showBadge" | "badgeSize"> {
  id: string;
  index: number;
  title: string;
  appearance: DynamicTabAppearance;
  isActive: boolean;
  compactSpacing?: boolean;
  isEditable: boolean;
  isClosable: boolean;
  iconName?: string;
}

const CLOSE_ANIMATION_DURATION = 300;
const TITLE_INPUT_MARGIN = 8;

const { id, index, title, isActive, isEditable, isClosable, badgeContent, badgeCount, badgeIcon, iconName } =
  defineProps<DynamicTabItemProps>();

const emit = defineEmits<{
  select: [];
  close: [];
  rename: [title: string];
}>();

const tab = useTemplateRef<HTMLLIElement>("tab");
useSortable({ id: () => id, index: () => index, element: tab, modifiers: [RestrictToHorizontalAxis] });

// The narrower the tab, the less it displays.
const width = ref<number>();
const resizeObserver = new ResizeObserver(() => {
  width.value = tab.value?.offsetWidth;
});
const hasBadge = computed(
  () => (badgeContent === "number" && (badgeCount ?? 0) > 0) || (badgeContent === "icon" && !!badgeIcon),
);
const displayState = computed(() =>
  width.value === undefined
    ? undefined
    : computeTabItemDisplayState(width.value, {
        isActive,
        hasBadge: hasBadge.value,
        iconName: isValidIconName(iconName ?? "") ? iconName : undefined,
        isClosable,
      }),
);
const hasContent = computed(
  () =>
    displayState.value?.shouldDisplayBadge ||
    displayState.value?.shouldDisplayIcon ||
    displayState.value?.shouldDisplayText,
);

const isDisplayed = ref(false);
let cancelNextFrame: (() => void) | undefined;
onMounted(() => {
  if (tab.value) {
    width.value = tab.value.offsetWidth;
    resizeObserver.observe(tab.value);
  }
  cancelNextFrame = waitForNextFrame(() => {
    isDisplayed.value = true;
  });
});

const isClosing = ref(false);
let closeTimeout: ReturnType<typeof setTimeout> | undefined;

function close() {
  if (!isClosing.value) {
    isClosing.value = true;
    closeTimeout = setTimeout(() => emit("close"), CLOSE_ANIMATION_DURATION);
  }
}

onBeforeUnmount(() => {
  cancelNextFrame?.();
  clearTimeout(closeTimeout);
  resizeObserver.disconnect();
});

const input = useTemplateRef<HTMLInputElement>("input");
const isEditing = ref(false);
const editedTitle = ref("");
const inputWidth = ref("0px");

function updateInputWidth() {
  if (input.value) {
    inputWidth.value = `${getTextWidth(input.value)(editedTitle.value) + TITLE_INPUT_MARGIN}px`;
  }
}

async function startEditing() {
  if (!isEditable || isEditing.value) {
    return;
  }
  editedTitle.value = title;
  isEditing.value = true;
  await nextTick();
  updateInputWidth();
  input.value?.focus();
}

function stopEditing({ isCommitted }: { isCommitted: boolean }) {
  // The input also loses the focus when it is removed.
  if (!isEditing.value) {
    return;
  }
  isEditing.value = false;
  const committedTitle = resolveCommittedTitle(editedTitle.value, title);
  if (isCommitted && committedTitle.changed) {
    emit("rename", committedTitle.title);
  }
}

function handleTitleKeyDown(event: KeyboardEvent) {
  if (event.key === ENTER_KEY || event.key === SPACE_KEY) {
    event.preventDefault();
    startEditing();
  }
}

function handleInputKeyDown(event: KeyboardEvent) {
  event.stopPropagation();
  if (event.key === ENTER_KEY || event.key === ESCAPE_KEY) {
    event.preventDefault();
    stopEditing({ isCommitted: event.key === ENTER_KEY });
    tab.value?.focus();
  }
}
</script>

<template>
  <li
    :id="id"
    ref="tab"
    :class="style['rte-dynamic-tab-item']"
    role="tab"
    :aria-label="title"
    :aria-selected="isActive"
    :tabindex="isActive ? 0 : -1"
    :data-tab-id="id"
    :data-active="isActive"
    :data-appearance="appearance"
    :data-compact-spacing="compactSpacing"
    :data-is-animating="isDisplayed"
    :data-is-disappearing="isClosing"
    @click="emit('select')"
  >
    <div
      v-if="displayState && hasContent"
      style="display: flex; align-items: center; gap: 8px; width: 100%; overflow: hidden; min-width: auto"
    >
      <Badge
        v-if="displayState.shouldDisplayBadge"
        content="empty"
        size="s"
        :badge-type="badgeType"
        :style="{ marginLeft: displayState.isZeroToExtraSmall ? '4px' : undefined }"
      />
      <Icon
        v-if="displayState.shouldDisplayIcon && iconName"
        :name="iconName"
        :appearance="isActive ? 'filled' : 'outlined'"
        style="flex: none"
      />
      <div
        v-if="displayState.shouldDisplayText"
        :class="style['rte-dynamic-tab-item__title']"
        :tabindex="isActive && isEditable && !isEditing ? 0 : -1"
        :role="isEditable && !isEditing ? 'button' : undefined"
        :aria-label="isEditable && !isEditing ? `Renommer l'onglet ${title}` : undefined"
        @dblclick="startEditing"
        @keydown="handleTitleKeyDown"
      >
        <input
          v-if="isEditing"
          ref="input"
          v-model="editedTitle"
          type="text"
          aria-label="Titre de l'onglet"
          :style="{ width: inputWidth, maxWidth: '100%' }"
          @input="updateInputWidth"
          @blur="stopEditing({ isCommitted: true })"
          @keydown="handleInputKeyDown"
        />
        <span v-else :data-is-animating="isDisplayed">{{ title }}</span>
      </div>
    </div>
    <button
      v-if="displayState?.shouldDisplayCloseButton"
      type="button"
      :class="style['rte-dynamic-tab-item__close-button']"
      :aria-label="`Fermer l'onglet ${title}`"
      @click.stop="close"
    >
      <Icon name="close" />
    </button>
  </li>
</template>

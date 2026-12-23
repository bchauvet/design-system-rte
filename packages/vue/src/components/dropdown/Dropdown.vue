<script setup lang="ts">
import type { Position } from "@design-system-rte/core/components/common/common-types";
import { DROPDOWN_ANIMATION_DURATION } from "@design-system-rte/core/components/dropdown/dropdown.constants";
import type { DropdownProps as CoreDropdownProps } from "@design-system-rte/core/components/dropdown/dropdown.interface";
import { DropdownManager } from "@design-system-rte/core/components/dropdown/DropdownManager";
import {
  getAutoAlignment,
  getAutoPlacementDropdown,
  getCoordinates,
} from "@design-system-rte/core/components/utils/auto-placement";
import { FOCUSABLE_BUTTONS_QUERY } from "@design-system-rte/core/constants/dom/dom.constants";
import {
  ARROW_DOWN_KEY,
  ARROW_UP_KEY,
  ESCAPE_KEY,
  TAB_KEY,
} from "@design-system-rte/core/constants/keyboard/keyboard.constants";
import { computed, ref, useId, useTemplateRef, watch } from "vue";

import { useAnimatedMount } from "../../composables/useAnimatedMount";
import { getOverlayLevel, useFloatingPosition } from "../../composables/useFloatingPosition";
import Divider from "../divider/Divider.vue";
import Overlay from "../overlay/Overlay.vue";

import style from "./BaseDropdown.module.scss";
import { provideDropdownContext, useDropdownContext } from "./dropdown-context";
import { focusFirstItem, focusSiblingItem } from "./dropdown-focus";

// disabled and autoOpen have no effect on the React component either.
interface DropdownProps extends Omit<CoreDropdownProps, "onClose" | "disabled" | "autoOpen"> {
  /** Wraps the content in a list. Set it to false for a content other than DropdownItem. */
  isList?: boolean;
  hasMaxWidth?: boolean;
  overlayLevel?: "low" | "high";
  maxHeight?: number | string;
}

defineOptions({ inheritAttrs: false });

const {
  dropdownId: dropdownIdProp,
  hasParent,
  position = "bottom",
  alignment = "start",
  autoClose = true,
  isOpen,
  offset = 0,
  autofocus = true,
  isList = true,
  hasMaxWidth = true,
  overlayLevel,
  maxHeight,
} = defineProps<DropdownProps>();

const emit = defineEmits<{
  "update:isOpen": [isOpen: boolean];
  close: [];
}>();

defineSlots<{
  /** Element that opens the dropdown. */
  trigger(): unknown;
  /** Content of the dropdown, usually DropdownItem components. */
  default?(): unknown;
  header?(): unknown;
  footer?(): unknown;
}>();

const dropdownId = dropdownIdProp ?? `dropdown-${useId()}`;
const parent = useDropdownContext();

const { shouldRender, isAnimating } = useAnimatedMount(() => isOpen, DROPDOWN_ANIMATION_DURATION);

const trigger = useTemplateRef<HTMLDivElement>("trigger");
const dropdown = useTemplateRef<HTMLDivElement>("dropdown");

const displayedPosition = ref<Position>(position);
const coordinates = ref({ top: 0, left: 0 });
const displayedLevel = computed(() => {
  if (overlayLevel) {
    return overlayLevel;
  }
  // A submenu is displayed above the menu it comes from.
  if (hasParent && parent) {
    return parent.overlayLevel();
  }
  return shouldRender.value ? getOverlayLevel(trigger.value) : "low";
});

useFloatingPosition(dropdown, updatePosition, {
  sources: [() => position, () => alignment, () => offset],
  // A filtered list changes size while it is open.
  observesSize: true,
});

provideDropdownContext({
  dropdownId,
  parentId: hasParent ? parent?.dropdownId : undefined,
  overlayLevel: () => displayedLevel.value,
  isAutoClosed: () => autoClose,
  closeRoot,
  focusRootTrigger,
  isRootTriggerField,
});

function updatePosition() {
  if (!trigger.value || !dropdown.value) {
    return;
  }

  const hostElement = hasParent ? (trigger.value.querySelector("li") ?? trigger.value) : trigger.value;
  const isAutomatic = hasParent || position === "auto";
  const resolvedPosition = isAutomatic
    ? getAutoPlacementDropdown({
        hostElement,
        castedElement: dropdown.value,
        defaultPosition: hasParent ? "right" : "bottom",
        offset: hasParent ? offset : 0,
        hasDropdownParent: hasParent,
      })
    : (position as Exclude<Position, "auto">);
  const resolvedAlignment = hasParent ? getAutoAlignment(hostElement, dropdown.value, resolvedPosition) : alignment;

  displayedPosition.value = resolvedPosition;
  coordinates.value = getCoordinates(resolvedPosition, hostElement, dropdown.value, offset, resolvedAlignment);
}

function closeRoot() {
  if (hasParent && parent) {
    parent.closeRoot();
    return;
  }
  emit("update:isOpen", false);
  emit("close");
  DropdownManager.closeAll();
}

function isRootTriggerField(): boolean {
  return hasParent && parent ? parent.isRootTriggerField() : !!trigger.value?.querySelector("input, textarea");
}

function focusRootTrigger() {
  if (hasParent && parent) {
    parent.focusRootTrigger();
    return;
  }
  const button = trigger.value?.querySelector<HTMLElement>(FOCUSABLE_BUTTONS_QUERY);
  (button ?? trigger.value)?.focus({ preventScroll: true });
}

watch(
  [() => isOpen, dropdown],
  () => {
    if (isOpen && dropdown.value && autofocus) {
      focusFirstItem(dropdownId);
    }
  },
  { flush: "post" },
);

// The root dropdown handles the clicks outside for its submenus.
watch(
  () => isOpen && !hasParent,
  (isListening, _, onCleanup) => {
    if (isListening) {
      document.addEventListener("mousedown", handleMouseDown);
      onCleanup(() => document.removeEventListener("mousedown", handleMouseDown));
    }
  },
  { immediate: true },
);

function handleMouseDown(event: MouseEvent) {
  const target = event.target as Element;
  if (!target.closest("[data-dropdown-id]") && !trigger.value?.contains(target)) {
    closeRoot();
  }
}

function handleKeyDown(event: KeyboardEvent) {
  if (event.key === ARROW_DOWN_KEY || event.key === ARROW_UP_KEY) {
    event.preventDefault();
    event.stopPropagation();
    focusSiblingItem(event.currentTarget as HTMLElement, event.key === ARROW_DOWN_KEY ? 1 : -1);
  } else if (event.key === ESCAPE_KEY) {
    // Closed on keyup. Stopped here so that a dialog containing the trigger stays open.
    event.preventDefault();
    event.stopPropagation();
  }
}

function handleKeyUp(event: KeyboardEvent) {
  if (event.key === ESCAPE_KEY) {
    event.preventDefault();
    event.stopPropagation();
    closeRoot();
    focusRootTrigger();
  }
}

function handleTriggerKeyDown(event: KeyboardEvent) {
  if (event.key === TAB_KEY && !hasParent && isList && dropdown.value) {
    event.preventDefault();
    focusSiblingItem(dropdown.value, 1);
  }
}
</script>

<template>
  <div
    ref="trigger"
    :class="style.trigger"
    :data-has-parent="hasParent || undefined"
    :tabindex="hasParent ? undefined : -1"
    @keydown="handleTriggerKeyDown"
  >
    <slot name="trigger" />
  </div>
  <Overlay v-if="shouldRender">
    <div
      ref="dropdown"
      :class="style.dropdown"
      :data-has-max-width="hasMaxWidth || undefined"
      :data-dropdown-id="dropdownId"
      :data-position="displayedPosition"
      :data-open="isAnimating || undefined"
      :data-overlay-level="displayedLevel"
      v-bind="$attrs"
      :style="{
        top: `${coordinates.top}px`,
        left: `${coordinates.left}px`,
        maxHeight: typeof maxHeight === 'number' ? `${maxHeight}px` : maxHeight,
      }"
      @keydown="handleKeyDown"
      @keyup="handleKeyUp"
    >
      <div v-if="$slots.header" :class="[style['dropdown-menu-header'], 'rte-dropdown-menu-header']">
        <slot name="header" />
        <Divider />
      </div>
      <div :class="[style['dropdown-menu-content'], 'rte-dropdown-menu-content']">
        <ul v-if="isList" :class="style['dropdown-items']" role="menu">
          <slot />
        </ul>
        <slot v-else />
      </div>
      <div v-if="$slots.footer" :class="[style['dropdown-menu-footer'], 'rte-dropdown-menu-footer']">
        <Divider />
        <slot name="footer" />
      </div>
    </div>
  </Overlay>
</template>

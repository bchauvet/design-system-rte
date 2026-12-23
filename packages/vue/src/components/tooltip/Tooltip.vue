<script setup lang="ts">
import type { Position } from "@design-system-rte/core/components/common/common-types";
import { TOOLTIP_ANIMATION_DURATION, TOOLTIP_GAP } from "@design-system-rte/core/components/tooltip/tooltip.constants";
import type { TooltipProps as CoreTooltipProps } from "@design-system-rte/core/components/tooltip/tooltip.interface";
import { getTooltipGap } from "@design-system-rte/core/components/tooltip/tooltip.utils";
import { getAutoPlacement, getCoordinates } from "@design-system-rte/core/components/utils/auto-placement";
import { FOCUSABLE_ELEMENTS_QUERY } from "@design-system-rte/core/constants/dom/dom.constants";
import { ESCAPE_KEY } from "@design-system-rte/core/constants/keyboard/keyboard.constants";
import { hasEllipsisInSubtree } from "@design-system-rte/core/utils/ellipsis.utils";
import { computed, ref, useId, useTemplateRef, watch, type StyleValue } from "vue";

import { useAnimatedMount } from "../../composables/useAnimatedMount";
import { getOverlayLevel, useFloatingPosition } from "../../composables/useFloatingPosition";
import Overlay from "../overlay/Overlay.vue";

import style from "./Tooltip.module.scss";

interface TooltipProps extends CoreTooltipProps {
  triggerStyles?: StyleValue;
  /** Lets the trigger receive the focus. Set it to false when the slot is already focusable. */
  shouldFocusTrigger?: boolean;
  /** Opens the tooltip only when a text of the trigger is truncated. */
  showOnEllipsis?: boolean;
  preventOpening?: boolean;
}

defineOptions({ inheritAttrs: false });

const {
  position = "top",
  alignment = "center",
  label,
  arrow = true,
  gap = TOOLTIP_GAP,
  shouldFocusTrigger = true,
  showOnEllipsis,
  preventOpening,
} = defineProps<TooltipProps>();

const isOpen = ref(false);
const { shouldRender, isAnimating } = useAnimatedMount(() => isOpen.value, TOOLTIP_ANIMATION_DURATION);

const trigger = useTemplateRef<HTMLDivElement>("trigger");
const tooltip = useTemplateRef<HTMLDivElement>("tooltip");
const labelId = `tooltip-${useId()}`;

const displayedPosition = ref<Position>(position);
const coordinates = ref({ top: 0, left: 0 });
const overlayLevel = computed(() => (shouldRender.value ? getOverlayLevel(trigger.value) : "low"));

useFloatingPosition(tooltip, updatePosition, { sources: [() => position, () => arrow, () => gap, () => label] });

function updatePosition() {
  if (!trigger.value || !tooltip.value) {
    return;
  }
  const tooltipGap = getTooltipGap(arrow, gap);
  const resolvedPosition =
    position === "auto" ? getAutoPlacement(trigger.value, tooltip.value, "top", tooltipGap, true) : position;
  displayedPosition.value = resolvedPosition;
  coordinates.value = getCoordinates(resolvedPosition, trigger.value, tooltip.value, tooltipGap);
}

// Links the tooltip to what it describes: the trigger, or the focusable elements it contains.
watch(
  () => !!tooltip.value && !!label,
  (isDescribed, _, onCleanup) => {
    if (!isDescribed || !trigger.value) {
      return;
    }
    const describedElements = shouldFocusTrigger
      ? [trigger.value]
      : Array.from(trigger.value.querySelectorAll(FOCUSABLE_ELEMENTS_QUERY));

    describedElements.forEach((element) => setDescription(element, (ids) => [...ids, labelId]));
    onCleanup(() =>
      describedElements.forEach((element) => setDescription(element, (ids) => ids.filter((id) => id !== labelId))),
    );
  },
  { flush: "post" },
);

function setDescription(element: Element, getIds: (currentIds: string[]) => string[]) {
  const currentIds = element.getAttribute("aria-describedby")?.split(" ") ?? [];
  const ids = getIds(currentIds);
  if (ids.length > 0) {
    element.setAttribute("aria-describedby", ids.join(" "));
  } else {
    element.removeAttribute("aria-describedby");
  }
}

function open() {
  const isTruncated = () => !!trigger.value && hasEllipsisInSubtree(trigger.value);
  if (!preventOpening && (!showOnEllipsis || isTruncated())) {
    isOpen.value = true;
  }
}

function close() {
  isOpen.value = false;
}

function handleKeyDown(event: KeyboardEvent) {
  if (event.key === ESCAPE_KEY && isOpen.value) {
    event.stopPropagation();
    close();
  }
}
</script>

<template>
  <div
    ref="trigger"
    :class="style['tooltip-trigger']"
    :style="triggerStyles"
    :tabindex="shouldFocusTrigger ? 0 : undefined"
    @mouseenter="open"
    @mouseleave="close"
    @focusin="open"
    @focusout="close"
    @keydown="handleKeyDown"
  >
    <slot />
    <Overlay v-if="shouldRender">
      <div
        ref="tooltip"
        :class="style.tooltip"
        :data-position="displayedPosition"
        :data-open="isAnimating || undefined"
        :data-alignment="alignment"
        :data-arrow="arrow"
        :data-overlay-level="overlayLevel"
        :style="{ top: `${coordinates.top}px`, left: `${coordinates.left}px` }"
        v-bind="$attrs"
      >
        <span v-if="label" :id="labelId" role="tooltip" :class="style.tooltipLabel">{{ label }}</span>
      </div>
    </Overlay>
  </div>
</template>

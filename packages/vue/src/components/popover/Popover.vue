<script setup lang="ts">
import type { Alignment, Position } from "@design-system-rte/core/components/common/common-types";
import { POPOVER_GAP, POPOVER_GAP_ARROW } from "@design-system-rte/core/components/popover/popover.constants";
import type { PopoverProps as CorePopoverProps } from "@design-system-rte/core/components/popover/popover.interface";
import {
  getAutoAlignment,
  getAutoPlacement,
  getCoordinates,
} from "@design-system-rte/core/components/utils/auto-placement";
import { ENTER_KEY } from "@design-system-rte/core/constants/keyboard/keyboard.constants";
import { logError } from "@design-system-rte/core/utils/log-handlers";
import { computed, ref, useId, useTemplateRef, watch, watchEffect, type StyleValue } from "vue";

import { useAnimatedMount } from "../../composables/useAnimatedMount";
import { useEscapeKey } from "../../composables/useEscapeKey";
import { getOverlayLevel, useFloatingPosition } from "../../composables/useFloatingPosition";
import { useFocusTrap } from "../../composables/useFocusTrap";
import Button from "../button/Button.vue";
import Overlay from "../overlay/Overlay.vue";

import style from "./Popover.module.scss";

interface PopoverProps extends Omit<CorePopoverProps, "onClickPrimaryButton" | "onClickSecondaryButton"> {
  triggerStyles?: StyleValue;
  ariaLabel?: string;
}

defineOptions({ inheritAttrs: false });

const {
  position = "auto",
  alignment,
  arrow = true,
  title,
  ariaLabel,
  closeOnClickOutside = true,
  closeOnEscape = true,
} = defineProps<PopoverProps>();

const emit = defineEmits<{
  clickPrimaryButton: [];
  clickSecondaryButton: [];
}>();

defineSlots<{
  /** Element that opens the popover. */
  default(): unknown;
}>();

const isOpen = ref(false);
const { shouldRender, isAnimating } = useAnimatedMount(() => isOpen.value, 150);

const trigger = useTemplateRef<HTMLDivElement>("trigger");
const popover = useTemplateRef<HTMLDivElement>("popover");
const titleId = `popover-title-${useId()}`;

const displayedPosition = ref<Position>(position);
const displayedAlignment = ref<Alignment | undefined>(alignment);
const coordinates = ref({ top: 0, left: 0 });
const overlayLevel = computed(() => (shouldRender.value ? getOverlayLevel(trigger.value) : "low"));

useFloatingPosition(popover, updatePosition, { sources: [() => position, () => alignment, () => arrow] });
useFocusTrap(popover, () => shouldRender.value);
useEscapeKey(
  () => {
    if (closeOnEscape) {
      close();
    }
  },
  () => isOpen.value,
);

const hasAccessibleName = computed(() => !!title || !!ariaLabel);
watchEffect(() => {
  if (!hasAccessibleName.value) {
    logError("Popover", "The 'title' or 'aria-label' prop is required.");
  }
});

watch(
  () => isOpen.value && closeOnClickOutside,
  (isListening, _, onCleanup) => {
    if (isListening) {
      document.addEventListener("mousedown", handleMouseDown);
      onCleanup(() => document.removeEventListener("mousedown", handleMouseDown));
    }
  },
);

function updatePosition() {
  if (!trigger.value || !popover.value) {
    return;
  }
  const gap = arrow ? POPOVER_GAP_ARROW : POPOVER_GAP;
  const resolvedPosition = position === "auto" ? getAutoPlacement(trigger.value, popover.value, "top", gap) : position;
  const resolvedAlignment = alignment ?? getAutoAlignment(trigger.value, popover.value, resolvedPosition);
  displayedPosition.value = resolvedPosition;
  displayedAlignment.value = resolvedAlignment;
  coordinates.value = getCoordinates(resolvedPosition, trigger.value, popover.value, gap, resolvedAlignment);
}

function open(event: Event) {
  if (!isOpen.value) {
    event.preventDefault();
    isOpen.value = true;
  }
}

function close() {
  isOpen.value = false;
}

function handleMouseDown(event: MouseEvent) {
  const target = event.target as Node;
  if (!trigger.value?.contains(target) && !popover.value?.contains(target)) {
    close();
  }
}

function handleKeyDown(event: KeyboardEvent) {
  if (event.key === ENTER_KEY) {
    event.preventDefault();
    open(event);
  }
}

function handlePrimaryClick() {
  emit("clickPrimaryButton");
  close();
}

function handleSecondaryClick() {
  emit("clickSecondaryButton");
  close();
}
</script>

<template>
  <div
    v-if="hasAccessibleName"
    ref="trigger"
    :class="style.popoverTrigger"
    :style="triggerStyles"
    @click="open"
    @keydown="handleKeyDown"
  >
    <slot />
    <Overlay v-if="shouldRender">
      <div
        ref="popover"
        :class="style.popover"
        role="dialog"
        aria-modal="true"
        :aria-label="ariaLabel"
        :aria-labelledby="title && !ariaLabel ? titleId : undefined"
        :data-arrow="arrow"
        :data-overlay-level="overlayLevel"
        :data-position="displayedPosition"
        :data-alignment="displayedAlignment"
        :data-open="isAnimating || undefined"
        :style="{ top: `${coordinates.top}px`, left: `${coordinates.left}px` }"
        v-bind="$attrs"
      >
        <div :class="style.popoverInner">
          <div :class="style.popoverContentContainer">
            <div v-if="title" :id="titleId" :class="style.popoverTitle">{{ title }}</div>
            <div :class="style.popoverContent">{{ content }}</div>
          </div>
          <div :class="style.popoverButtonContainer">
            <Button
              v-if="secondaryButtonLabel"
              :label="secondaryButtonLabel"
              hierarchy="secondary"
              @click="handleSecondaryClick"
            />
            <Button :label="primaryButtonLabel" hierarchy="primary" @click="handlePrimaryClick" />
          </div>
        </div>
      </div>
    </Overlay>
  </div>
</template>

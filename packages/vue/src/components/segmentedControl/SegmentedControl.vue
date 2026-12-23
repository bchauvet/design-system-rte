<script setup lang="ts">
import {
  focusNextSegmentElement,
  focusPreviousSegmentElement,
  getSegmentPosition,
  getSegmentTabIndex,
  isValidSegmentedControlOptions,
} from "@design-system-rte/core/components/segmented-control/segmented-control-utils";
import type { SegmentedControlProps as CoreSegmentedControlProps } from "@design-system-rte/core/components/segmented-control/segmented-control.interface";
import {
  ARROW_LEFT_KEY,
  ARROW_RIGHT_KEY,
  ENTER_KEY,
  SPACE_KEY,
} from "@design-system-rte/core/constants/keyboard/keyboard.constants";
import { computed, onMounted, ref, useTemplateRef } from "vue";

import { toIndicatorStyle, useSelectedIndicator } from "../../composables/useSelectedIndicator";

import Segment from "./Segment.vue";
import style from "./SegmentedControl.module.scss";

const { options, appearance = "brand" } =
  defineProps<Omit<CoreSegmentedControlProps, "selectedSegment" | "onChange">>();

const selectedSegment = defineModel<string>("selectedSegment");

// Logs what is wrong with the options.
const isValid = computed(() => isValidSegmentedControlOptions(options));

const container = useTemplateRef<HTMLDivElement>("container");
const { indicator } = useSelectedIndicator(
  container,
  () => selectedSegment.value,
  () => "center",
);

const isInitialAnimationDisabled = ref(true);
onMounted(() => {
  requestAnimationFrame(() => {
    isInitialAnimationDisabled.value = false;
  });
});

const focusedSegmentId = ref<string | null>(null);

function handleFocusOut(event: FocusEvent) {
  if (!container.value?.contains(event.relatedTarget as Node | null)) {
    focusedSegmentId.value = null;
  }
}

function select(id: string) {
  if (id !== selectedSegment.value) {
    selectedSegment.value = id;
  }
}

function handleKeyDown(event: KeyboardEvent) {
  const segments = Array.from(container.value?.querySelectorAll<HTMLElement>("[role='radio']") ?? []);
  const index = segments.indexOf(event.target as HTMLElement);
  if (index === -1 || ![SPACE_KEY, ENTER_KEY, ARROW_LEFT_KEY, ARROW_RIGHT_KEY].includes(event.key)) {
    return;
  }

  event.preventDefault();
  if (event.key === ARROW_RIGHT_KEY) {
    focusNextSegmentElement(index, segments);
  } else if (event.key === ARROW_LEFT_KEY) {
    focusPreviousSegmentElement(index, segments);
  } else {
    select(options[index].id);
  }
}
</script>

<template>
  <div
    v-if="isValid"
    ref="container"
    role="radiogroup"
    :class="style['segmented-control']"
    :data-compact-spacing="isCompact"
    :data-number-of-segments="options.length"
    @focusout="handleFocusOut"
    @keydown="handleKeyDown"
  >
    <span
      :class="style['segment-selected-indicator']"
      :data-compact-spacing="isCompact"
      :data-initial-animation-disabled="isInitialAnimationDisabled"
      :style="toIndicatorStyle(indicator)"
    />
    <Segment
      v-for="(option, index) in options"
      :key="option.id"
      v-bind="option"
      :position="getSegmentPosition(index, options.length)"
      :is-selected="option.id === selectedSegment"
      :appearance="appearance"
      :is-compact="isCompact"
      :tab-index="
        getSegmentTabIndex({
          segmentId: option.id,
          selectedSegmentId: selectedSegment,
          focusedSegmentId,
          fallbackTabStopSegmentId: options[0].id,
        })
      "
      @click="select(option.id)"
      @focus="focusedSegmentId = option.id"
    />
  </div>
</template>

<script setup lang="ts">
import { ARROW_DOWN_KEY, ARROW_UP_KEY } from "@design-system-rte/core/constants/keyboard/keyboard.constants";

import Icon from "../../../icon/Icon.vue";

import style from "./TimePickerDigit.module.scss";

const { value, readOnly } = defineProps<{
  value: string;
  /** Name of the segment, such as "heures". */
  label: string;
  unit: "h" | "m" | "s";
  withSeparator?: boolean;
  readOnly?: boolean;
}>();

const emit = defineEmits<{
  input: [value: string];
  step: [direction: 1 | -1];
  leave: [];
}>();

function step(direction: 1 | -1) {
  if (!readOnly) {
    emit("step", direction);
  }
}

function handleKeyDown(event: KeyboardEvent) {
  if (event.key === ARROW_UP_KEY || event.key === ARROW_DOWN_KEY) {
    event.preventDefault();
    step(event.key === ARROW_UP_KEY ? 1 : -1);
  }
}

function handleInput(event: Event) {
  const input = event.target as HTMLInputElement;
  if (/^\d{0,2}$/.test(input.value)) {
    emit("input", input.value);
  } else {
    input.value = value;
  }
}
</script>

<template>
  <div :class="style['rte-time-picker-segment-container']">
    <div :class="style['rte-time-picker-segment-controls']">
      <button
        type="button"
        tabindex="-1"
        :class="style['rte-time-picker-segment-controls-button']"
        :aria-label="`Augmenter les ${label}`"
        @click="step(1)"
      >
        <Icon name="arrow-chevron-up" :size="24" />
      </button>
      <input
        type="text"
        inputmode="numeric"
        autocomplete="off"
        :class="style['rte-time-picker-segment-input']"
        :aria-label="label.charAt(0).toUpperCase() + label.slice(1)"
        :value="value"
        :readonly="readOnly"
        :tabindex="readOnly ? -1 : 0"
        @input="handleInput"
        @keydown="handleKeyDown"
        @blur="emit('leave')"
      />
      <button
        type="button"
        tabindex="-1"
        :class="style['rte-time-picker-segment-controls-button']"
        :aria-label="`Diminuer les ${label}`"
        @click="step(-1)"
      >
        <Icon name="arrow-chevron-down" :size="24" />
      </button>
    </div>
    <span>{{ unit }}</span>
  </div>
  <span v-if="withSeparator" :class="style['rte-time-picker-segment-separator']">:</span>
</template>

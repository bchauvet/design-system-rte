<script setup lang="ts">
import { CHIP_TYPE_TO_ARIA_ROLE_MAP } from "@design-system-rte/core/components/chip/chip.constants";
import type { ChipProps as CoreChipProps } from "@design-system-rte/core/components/chip/chip.interface";
import {
  BACKSPACE_KEY,
  DELETE_KEY,
  ENTER_KEY,
  SPACE_KEY,
} from "@design-system-rte/core/constants/keyboard/keyboard.constants";
import { computed, useId, useTemplateRef } from "vue";

import Icon from "../icon/Icon.vue";

import style from "./Chip.module.scss";

interface ChipProps extends Omit<CoreChipProps, "id" | "onClick" | "onClose"> {
  id?: string;
}

const {
  id,
  label,
  selected,
  disabled,
  type = "single",
  compactSpacing,
  appearance = "brand",
} = defineProps<ChipProps>();

const emit = defineEmits<{
  click: [event: MouseEvent | KeyboardEvent];
  close: [event: MouseEvent];
}>();

const INTERACTIVE_KEYS = [SPACE_KEY, ENTER_KEY, BACKSPACE_KEY, DELETE_KEY];

const generatedId = `chip-${useId()}`;
const chipId = computed(() => id ?? generatedId);
const isChecked = computed(() => type !== "input" && selected);
const deleteButton = useTemplateRef<HTMLButtonElement>("deleteButton");

function handleClick(event: MouseEvent | KeyboardEvent) {
  if (!disabled) {
    emit("click", event);
  }
}

// Keys pressed on the delete button belong to that button.
function isChipKey(event: KeyboardEvent): boolean {
  return event.target === event.currentTarget && INTERACTIVE_KEYS.includes(event.key);
}

function handleKeyDown(event: KeyboardEvent) {
  if (isChipKey(event)) {
    event.preventDefault();
  }
}

function handleKeyUp(event: KeyboardEvent) {
  if (!isChipKey(event)) {
    return;
  }

  if ([SPACE_KEY, ENTER_KEY].includes(event.key)) {
    handleClick(event);
  } else {
    deleteButton.value?.click();
  }
}
</script>

<template>
  <span
    :id="chipId"
    :role="CHIP_TYPE_TO_ARIA_ROLE_MAP[type]"
    :class="style.chip"
    :data-selected="isChecked"
    :data-disabled="disabled"
    :data-compact-spacing="compactSpacing"
    :data-type="type"
    :data-appearance="appearance"
    :tabindex="type === 'input' ? -1 : 0"
    :aria-checked="isChecked"
    :aria-disabled="disabled"
    @click="handleClick"
    @keydown="handleKeyDown"
    @keyup="handleKeyUp"
  >
    <span v-if="type === 'multi'" :class="style['chip-icon-container']">
      <span :class="[style['chip-icon'], { [style['chip-icon--visible']]: selected }]" :aria-hidden="!selected">
        <Icon name="check-circle" appearance="filled" :size="16" />
      </span>
      <span :class="[style['chip-icon'], { [style['chip-icon--visible']]: !selected }]" :aria-hidden="selected">
        <Icon name="radio-button-empty" :size="16" />
      </span>
    </span>
    <span :class="style['chip-label']" :data-type="type">{{ label }}</span>
    <button
      v-if="type === 'input'"
      :id="`${chipId}-delete-button`"
      ref="deleteButton"
      type="button"
      :class="style['chip-close-button']"
      :disabled="disabled"
      :aria-label="`Supprimer ${label}`"
      :value="label"
      :data-appearance="appearance"
      @click.stop="emit('close', $event)"
    >
      <Icon :class="style['chip-close-button--icon']" name="close" />
    </button>
  </span>
</template>

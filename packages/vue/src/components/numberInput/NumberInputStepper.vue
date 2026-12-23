<script setup lang="ts">
import type { NumberInputAppearance } from "@design-system-rte/core/components/number-input/number-input.interface";

import IconButton from "../iconButton/IconButton.vue";

import style from "./NumberInput.module.scss";

defineProps<{
  type: "increment" | "decrement";
  appearance: NumberInputAppearance;
  compactSpacing: boolean;
  disabled: boolean;
}>();

const emit = defineEmits<{ click: [] }>();
</script>

<template>
  <!-- Hidden from assistive technologies: the arrow keys of the field do the same. -->
  <span :class="[style.numberInputStepper, `number-input-stepper--${type}`]">
    <IconButton
      :name="type === 'increment' ? 'add' : 'remove'"
      :appearance="appearance"
      hierarchy="primary"
      icon-appearance="filled"
      :size="compactSpacing ? 's' : 'm'"
      :compact-spacing="compactSpacing"
      :disabled="disabled"
      tabindex="-1"
      aria-hidden="true"
      @click="emit('click')"
    />
  </span>
</template>

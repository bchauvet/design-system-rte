<script setup lang="ts">
import type { TextInputProps as CoreTextInputProps } from "@design-system-rte/core/components/text-input/text-input.interface";
import { computed, useTemplateRef } from "vue";

import BaseTextInput from "./baseTextInput/BaseTextInput.vue";

interface TextInputProps extends Omit<CoreTextInputProps, "id" | "rightIconSize" | "onRightIconClick"> {
  id?: string;
  required?: boolean;
  maxLength?: number;
  disabled?: boolean;
  readOnly?: boolean;
  width?: string;
}

const props = withDefaults(defineProps<TextInputProps>(), { width: "300px" });

const emit = defineEmits<{
  "update:value": [value: string];
  rightIconClick: [];
  enterKeyDown: [value: string];
}>();

const baseTextInput = useTemplateRef("baseTextInput");
defineExpose({ element: computed(() => baseTextInput.value?.element ?? null) });
</script>

<template>
  <BaseTextInput
    ref="baseTextInput"
    v-bind="props"
    :placeholder="disabled || readOnly ? undefined : placeholder"
    @update:value="emit('update:value', $event ?? '')"
    @right-icon-click="emit('rightIconClick')"
    @enter-key-down="emit('enterKeyDown', $event)"
  />
</template>

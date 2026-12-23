<script setup lang="ts">
import type { BaseTextInputProps as CoreBaseTextInputProps } from "@design-system-rte/core/components/text-input/text-input.interface";
import { ENTER_KEY } from "@design-system-rte/core/constants/keyboard/keyboard.constants";
import { computed, ref, useId, useTemplateRef, watch, type StyleValue } from "vue";

import { useContainerAttrs } from "../../../composables/useContainerAttrs";
import AssistiveText from "../../assistivetext/AssistiveText.vue";
import Icon from "../../icon/Icon.vue";
import IconButton from "../../iconButton/IconButton.vue";
import Label from "../../label/Label.vue";

import style from "./BaseTextInput.module.scss";

// Exported for the declaration files of the components built on this one.
export interface BaseTextInputProps extends Omit<
  CoreBaseTextInputProps,
  "id" | "value" | "rightIconSize" | "onRightIconClick"
> {
  id?: string;
  required?: boolean;
  maxLength?: number;
  disabled?: boolean;
  readOnly?: boolean;
  width?: string;
  inputStyle?: StyleValue;
}

defineOptions({ inheritAttrs: false });

const {
  id,
  labelPosition = "top",
  showCounter,
  defaultValue,
  leftIcon,
  rightIconAction,
  assistiveAppearance = "description",
  assistiveTextLabel,
  error,
  errorMessage,
  maxLength,
  disabled,
  readOnly,
} = defineProps<BaseTextInputProps>();

const value = defineModel<string>("value");

const emit = defineEmits<{
  rightIconClick: [];
  enterKeyDown: [value: string];
}>();

defineSlots<{
  /** Content placed after the field, such as a button. */
  right?(): unknown;
}>();

const { containerAttrs, inputAttrs } = useContainerAttrs();

const element = useTemplateRef<HTMLInputElement>("element");
defineExpose({ element });

const generatedId = `text-input-${useId()}`;
const inputId = computed(() => id ?? generatedId);
const assistiveTextId = computed(() => `${inputId.value}-assistive-text`);
const displayedAssistiveText = computed(() => (error && errorMessage) || assistiveTextLabel);

// As in React, the field shows what is typed even if the parent has not updated the value yet.
const inputValue = ref(value.value ?? defaultValue ?? "");
watch(value, (newValue) => {
  if (newValue !== undefined) {
    inputValue.value = newValue;
  }
});

const displayCounter = computed(() => showCounter && maxLength !== undefined);
const displayedLeftIcon = computed(() => (error ? "error" : leftIcon));

const isTextHidden = ref(false);
watch(
  () => rightIconAction,
  () => {
    isTextHidden.value = rightIconAction === "visibilityOn";
  },
  { immediate: true },
);

const rightIcon = computed(() => {
  if (!rightIconAction || readOnly || disabled) {
    return undefined;
  }
  if (rightIconAction === "clean") {
    return inputValue.value ? { name: "cancel", label: "Effacer" } : undefined;
  }
  return isTextHidden.value
    ? { name: "visibility-show", label: "Afficher le texte" }
    : { name: "visibility-hide", label: "Masquer le texte" };
});

function setValue(newValue: string) {
  inputValue.value = newValue;
  value.value = newValue;
}

function handleRightIconClick() {
  if (rightIconAction === "clean") {
    setValue("");
  } else {
    isTextHidden.value = !isTextHidden.value;
  }
  emit("rightIconClick");
}

function handleKeyDown(event: KeyboardEvent) {
  if (event.key === ENTER_KEY) {
    emit("enterKeyDown", inputValue.value);
  }
}

function handleBarClick(event: MouseEvent) {
  const isOnControl = (event.target as Element).closest("input, button");
  if (!disabled && !event.defaultPrevented && !isOnControl) {
    element.value?.focus();
  }
}
</script>

<template>
  <div
    v-bind="containerAttrs"
    :class="style.container"
    :data-label-position="labelPosition"
    :data-disabled="disabled"
    :data-error="error"
    :style="{ width }"
  >
    <div v-if="label" :class="style.text">
      <Label :html-for="inputId" :label="label" :required="required" :show-label-requirement="showLabelRequirement" />
      <p v-if="displayCounter && labelPosition === 'top'" :class="style.inputCounter" data-testid="input-counter">
        {{ inputValue.length }}/{{ maxLength }}
      </p>
    </div>
    <div :class="style.inputContainer">
      <div
        :class="style.input"
        :data-label-position="labelPosition"
        :data-disabled="disabled"
        :data-read-only="readOnly"
      >
        <div
          :class="style.inputBar"
          :data-compact-spacing="compactSpacing"
          :data-disabled="disabled"
          :data-read-only="readOnly"
          :data-error="error"
          :data-highlighted="highlighted"
          @click="handleBarClick"
        >
          <Icon
            v-if="displayedLeftIcon"
            :name="displayedLeftIcon"
            appearance="outlined"
            :class="style.leftIcon"
            :data-testid="`left-icon ${displayedLeftIcon}`"
          />
          <input
            :id="inputId"
            ref="element"
            :type="isTextHidden ? 'password' : 'text'"
            :class="style.inputField"
            :style="inputStyle"
            :maxlength="maxLength"
            :value="disabled ? '' : inputValue"
            :placeholder="placeholder"
            :disabled="disabled"
            :readonly="readOnly"
            :required="required"
            :aria-invalid="error || undefined"
            :aria-describedby="displayedAssistiveText ? assistiveTextId : undefined"
            :data-with-right-icon="!!rightIcon || undefined"
            :data-with-left-icon="!!displayedLeftIcon || undefined"
            v-bind="inputAttrs"
            @input="setValue(($event.target as HTMLInputElement).value)"
            @keydown="handleKeyDown"
          />
          <IconButton
            v-if="rightIcon"
            :name="rightIcon.name"
            icon-appearance="outlined"
            appearance="neutral"
            hierarchy="transparent"
            size="s"
            compact-spacing
            :class="style.rightIcon"
            :aria-label="rightIcon.label"
            data-testid="right-icon"
            @click="handleRightIconClick"
          />
        </div>
        <div v-if="$slots.right" :class="style.rightSlot"><slot name="right" /></div>
      </div>
      <AssistiveText
        v-if="displayedAssistiveText"
        :id="assistiveTextId"
        :label="displayedAssistiveText"
        :appearance="error ? 'error' : assistiveAppearance"
        :show-icon="showAssistiveIcon"
      />
    </div>
    <p v-if="displayCounter && labelPosition === 'side'" :class="style.inputCounter" data-testid="input-counter">
      {{ inputValue.length }}/{{ maxLength }}
    </p>
  </div>
</template>

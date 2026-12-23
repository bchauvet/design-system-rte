<script setup lang="ts">
import type { CheckboxProps as CoreCheckboxProps } from "@design-system-rte/core/components/checkbox/checkbox.interface";
import { SPACE_KEY } from "@design-system-rte/core/constants/keyboard/keyboard.constants";
import { computed, nextTick, useId } from "vue";

import { useContainerAttrs } from "../../composables/useContainerAttrs";
import Icon from "../icon/Icon.vue";

import style from "./Checkbox.module.scss";

interface CheckboxProps extends Omit<CoreCheckboxProps, "id"> {
  id?: string;
  /** Initial state when `v-model:checked` is not used. */
  defaultChecked?: boolean;
}

defineOptions({ inheritAttrs: false });

const { id, labelText, descriptionText, isDisabled, isError, errorText, isReadOnly, indeterminate, defaultChecked } =
  defineProps<CheckboxProps>();

// The undefined default tells "not provided" from "unchecked".
const checked = defineModel<boolean | undefined>("checked", { default: undefined });
const isChecked = computed(() => checked.value ?? defaultChecked);

const { containerAttrs, inputAttrs } = useContainerAttrs();

const generatedId = `checkbox-${useId()}`;
const inputId = computed(() => id ?? generatedId);
const descriptionId = computed(() => (labelText && descriptionText ? `${inputId.value}-description` : undefined));
const errorId = computed(() => (labelText && isError && errorText ? `${inputId.value}-error` : undefined));
const describedBy = computed(() => [descriptionId.value, errorId.value].filter(Boolean).join(" ") || undefined);

function handleKeyDown(event: KeyboardEvent) {
  if (isReadOnly && event.key === SPACE_KEY) {
    event.preventDefault();
  }
}

async function handleChange(event: Event) {
  const input = event.target as HTMLInputElement;
  if (!isReadOnly) {
    checked.value = input.checked;
    await nextTick();
  }
  // The browser has already toggled the input: realign it if the change was not accepted.
  input.checked = isChecked.value;
  input.indeterminate = indeterminate;
}
</script>

<template>
  <div
    v-bind="containerAttrs"
    :class="style['rte-checkbox-container']"
    :data-show-label="!!labelText"
    :data-disabled="isDisabled"
    :data-read-only="isReadOnly"
    :data-error="isError"
  >
    <input
      :id="inputId"
      type="checkbox"
      :class="style['rte-checkbox']"
      :checked="isChecked"
      :indeterminate="indeterminate"
      :disabled="isDisabled"
      :data-read-only="isReadOnly"
      :data-error="isError"
      :aria-invalid="isError || undefined"
      :aria-describedby="describedBy"
      v-bind="inputAttrs"
      @keydown="handleKeyDown"
      @change="handleChange"
    />
    <div
      :class="style['rte-checkbox-background']"
      :data-disabled="isDisabled"
      :data-read-only="isReadOnly"
      :data-error="isError"
    >
      <div :class="style['rte-checkbox-outer']" />
      <div :class="style['rte-checkbox-inner']" />
      <div :class="[style['rte-checkbox-icon-selected'], style['rte-checkbox-icons']]">
        <Icon name="check-small" :size="16" />
      </div>
      <div :class="[style['rte-checkbox-icon-indeterminated'], style['rte-checkbox-icons']]">
        <Icon name="check-indeterminate" :size="16" />
      </div>
    </div>
    <div v-if="labelText" :class="style['rte-checkbox-text-container']" :data-disabled="isDisabled">
      <label :for="inputId">{{ labelText }}</label>
      <p v-if="descriptionId" :id="descriptionId" :class="style['rte-checkbox-description']">{{ descriptionText }}</p>
      <p v-if="errorId" :id="errorId" :class="style['rte-checkbox-error']">{{ errorText }}</p>
    </div>
  </div>
</template>

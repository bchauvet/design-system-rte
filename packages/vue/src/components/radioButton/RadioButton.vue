<script setup lang="ts">
import {
  labelSize,
  RADIO_BUTTON_DISABLED_AND_ERROR,
  RADIO_BUTTON_MISSING_ACCESSIBLE_NAME_ERROR,
  RADIO_BUTTON_READ_ONLY_AND_ERROR,
} from "@design-system-rte/core/components/radio-button/radio-button.constants";
import type { RadioButtonProps as CoreRadioButtonProps } from "@design-system-rte/core/components/radio-button/radio-button.interface";
import { getRadioButtonAccessibleName } from "@design-system-rte/core/components/radio-button/radio-button.utils";
import { logError } from "@design-system-rte/core/utils/log-handlers";
import { computed, nextTick, useId, watchEffect } from "vue";

import { useContainerAttrs } from "../../composables/useContainerAttrs";
import AssistiveText from "../assistivetext/AssistiveText.vue";

import style from "./RadioButton.module.scss";

// The props deprecated in the core package are not carried over.
interface RadioButtonProps extends Omit<
  CoreRadioButtonProps,
  "label" | "disabled" | "error" | "errorMessage" | "readOnly"
> {
  id?: string;
  ariaLabelledby?: string;
  ariaDescribedby?: string;
}

defineOptions({ inheritAttrs: false });

const {
  id,
  labelText,
  ariaLabel,
  ariaLabelledby,
  ariaDescribedby,
  isDisabled,
  isError,
  isReadOnly,
  // Without isChecked, the browser holds the state.
  isChecked = undefined,
  errorText,
  descriptionText,
} = defineProps<RadioButtonProps>();

const emit = defineEmits<{ change: [event: Event] }>();

const { containerAttrs, inputAttrs } = useContainerAttrs();

const generatedId = `radio-button-${useId()}`;
const inputId = computed(() => id ?? generatedId);
const descriptionId = computed(() => (descriptionText ? `${inputId.value}-description` : undefined));
const errorId = computed(() => (isError && errorText ? `${inputId.value}-error` : undefined));
const describedBy = computed(
  () => [ariaDescribedby, descriptionId.value, errorId.value].filter(Boolean).join(" ") || undefined,
);

const accessibleLabel = computed(() => getRadioButtonAccessibleName({ label: labelText, ariaLabel }) ?? undefined);

const configurationError = computed(() => {
  if (isDisabled && isError) {
    return RADIO_BUTTON_DISABLED_AND_ERROR;
  }
  if (!accessibleLabel.value && !ariaLabelledby) {
    return RADIO_BUTTON_MISSING_ACCESSIBLE_NAME_ERROR;
  }
  if (isReadOnly && isError) {
    return RADIO_BUTTON_READ_ONLY_AND_ERROR;
  }
  return undefined;
});
watchEffect(() => {
  if (configurationError.value) {
    logError("Radio button", configurationError.value);
  }
});

function handleClick(event: MouseEvent) {
  // Restores the previous choice of the whole group. The native readonly has no effect on a radio.
  if (isReadOnly) {
    event.preventDefault();
  }
}

async function handleChange(event: Event) {
  emit("change", event);
  await nextTick();
  if (isChecked !== undefined) {
    (event.target as HTMLInputElement).checked = isChecked;
  }
}
</script>

<template>
  <div
    v-if="!configurationError"
    v-bind="containerAttrs"
    :class="style['rte-radioButtonContainer']"
    :data-disabled="isDisabled"
    :data-read-only="isReadOnly"
    :data-error="isError"
  >
    <input
      :id="inputId"
      type="radio"
      :value="value"
      :size="labelSize"
      :name="groupName"
      :class="style.radioButton"
      :checked="isChecked"
      :disabled="isDisabled"
      :data-error="isError"
      :data-read-only="isReadOnly"
      :aria-label="accessibleLabel"
      :aria-labelledby="ariaLabelledby"
      :aria-describedby="describedBy"
      v-bind="inputAttrs"
      @click="handleClick"
      @change="handleChange"
    />
    <div
      :class="style.radioButtonBackground"
      :data-disabled="isDisabled"
      :data-error="isError"
      :data-read-only="isReadOnly"
    >
      <div :class="style.radioButtonOuter" />
      <div :class="style.radioButtonInner" />
    </div>
    <div v-if="labelText || descriptionId || errorId" :class="style.radioButtonText">
      <label
        v-if="labelText"
        :for="inputId"
        :class="style.radioButtonLabel"
        :data-disabled="isDisabled"
        :data-error="isError"
        :data-read-only="isReadOnly"
        >{{ labelText }}</label
      >
      <AssistiveText
        v-if="descriptionText"
        :id="descriptionId"
        appearance="description"
        :label="descriptionText"
        is-compact
        :is-disabled="isDisabled"
      />
      <AssistiveText v-if="isError && errorText" :id="errorId" appearance="error" :label="errorText" is-compact />
    </div>
  </div>
</template>

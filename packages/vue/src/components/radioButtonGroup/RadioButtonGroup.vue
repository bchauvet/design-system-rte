<script setup lang="ts">
import type { RadioButtonGroupProps as CoreRadioButtonGroupProps } from "@design-system-rte/core/components/radio-button-group/radio-button-group.interface";
import { nextTick, useId, useTemplateRef, watchEffect } from "vue";

import RadioButton from "../radioButton/RadioButton.vue";
import RequiredIndicator from "../requiredindicator/RequiredIndicator.vue";

import style from "./RadioButtonGroup.module.scss";

const {
  direction = "horizontal",
  showItemsLabel = true,
  isError,
  disabled,
} = defineProps<Omit<CoreRadioButtonGroupProps, "selectedValue" | "onValueChange">>();

const selectedValue = defineModel<string>("selectedValue");

const fieldset = useTemplateRef<HTMLFieldSetElement>("fieldset");
const errorMessageId = `radio-button-group-${useId()}-error`;

watchEffect(() => {
  if (disabled && isError) {
    console.warn(
      "RadioButtonGroup cannot be both disabled and in an error state. Please choose one state or the other.",
    );
  }
});

async function handleChange(value: string) {
  selectedValue.value = value;
  await nextTick();
  // The browser has already moved the selection: realign the group if the change was not accepted.
  fieldset.value?.querySelectorAll<HTMLInputElement>("input[type='radio']").forEach((input) => {
    input.checked = input.value === selectedValue.value;
  });
}
</script>

<template>
  <div v-if="!(disabled && isError)" :class="style.radioButtonGroupContainer">
    <fieldset
      ref="fieldset"
      :class="style.radioButtonGroupFieldset"
      :data-error="isError"
      :data-disabled="disabled"
      :data-read-only="isReadOnly"
      :aria-describedby="isError && errorText ? errorMessageId : undefined"
    >
      <div :class="style.radioButtonGroupHeader">
        <div :class="style['rte-radioButtonGroupTitleContainer']" :data-show-label-requirement="showLabelRequirement">
          <legend v-if="groupTitleText" :class="style.groupTitle">{{ groupTitleText }}</legend>
          <RequiredIndicator :required="required" :show-label-requirement="showLabelRequirement" />
        </div>
        <p v-if="groupHelpText" :class="style.groupHelpText">{{ groupHelpText }}</p>
        <p v-if="errorText && isError" :id="errorMessageId" :class="style.errorMessage">{{ errorText }}</p>
      </div>
      <div :class="style.radioButtonGroup" :data-direction="direction">
        <RadioButton
          v-for="(item, index) in items"
          :key="item.value + index"
          :label-text="showItemsLabel ? (item.labelText ?? item.label) : undefined"
          :value="item.value"
          :group-name="groupName"
          :is-disabled="disabled"
          :is-error="isError"
          :is-read-only="isReadOnly"
          :is-checked="selectedValue === item.value"
          :aria-label="item.ariaLabel"
          :aria-labelledby="item.ariaLabelledBy"
          @change="handleChange(item.value)"
        />
      </div>
    </fieldset>
  </div>
</template>

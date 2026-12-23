<script setup lang="ts">
import { IconSize } from "@design-system-rte/core/components/icon/icon.constants";
import {
  SELECT_DROPDOWN_OFFSET,
  THRESHOLD_BOTTOM_POSITION,
} from "@design-system-rte/core/components/select/select.constants";
import type { SelectProps as CoreSelectProps } from "@design-system-rte/core/components/select/select.interface";
import { getSelectedOption } from "@design-system-rte/core/components/select/select.utils";
import { ARROW_DOWN_KEY, ENTER_KEY, SPACE_KEY } from "@design-system-rte/core/constants/keyboard/keyboard.constants";
import { computed, ref, useId, useTemplateRef, watchEffect } from "vue";

import AssistiveText from "../assistivetext/AssistiveText.vue";
import Badge from "../badge/Badge.vue";
import Chip from "../chip/Chip.vue";
import Dropdown from "../dropdown/Dropdown.vue";
import DropdownItem from "../dropdown/dropdownItem/DropdownItem.vue";
import Icon from "../icon/Icon.vue";
import IconButton from "../iconButton/IconButton.vue";
import Label from "../label/Label.vue";

import style from "./Select.module.scss";

// labelId, readOnly and showResetIcon have no effect on the React component either.
interface SelectProps extends Omit<
  CoreSelectProps,
  "id" | "value" | "width" | "onChange" | "onClear" | "labelId" | "readOnly" | "showResetIcon"
> {
  id?: string;
  width?: number | string;
}

defineOptions({ inheritAttrs: false });

const {
  id,
  options = [],
  multiple,
  defaultValue,
  labelPosition = "top",
  showLabel = true,
  isError,
  errorMessage,
  assistiveTextLabel,
  assistiveAppearance = "description",
  disabled,
  readonly,
  showResetButton,
  withSelectAll = true,
  optionToDisplay = "highest-selected",
  width = "350px",
  compactSpacing,
  variant = "default",
} = defineProps<SelectProps>();

const value = defineModel<string | string[]>("value");

const emit = defineEmits<{ clear: [] }>();

defineSlots<{
  /** Content displayed above the options. */
  header?(): unknown;
  /** Content displayed below the options. */
  footer?(): unknown;
  /** Replaces the options. */
  body?(): unknown;
}>();

const element = useTemplateRef<HTMLDivElement>("element");
defineExpose({ element });

const generatedId = `select-${useId()}`;
const selectId = computed(() => id ?? generatedId);
const labelId = computed(() => `${selectId.value}-label`);
const dropdownId = computed(() => `${selectId.value}-dropdown`);
const assistiveTextId = computed(() => `${selectId.value}-assistive-text`);

const currentValue = computed(() => value.value ?? defaultValue ?? (multiple ? [] : ""));
const selectedValues = computed(() => {
  if (Array.isArray(currentValue.value)) {
    return currentValue.value;
  }
  return currentValue.value ? [currentValue.value] : [];
});
const displayedOption = computed(() => getSelectedOption(optionToDisplay, options, currentValue.value));

const isValueValid = computed(() => Array.isArray(currentValue.value) === !!multiple);
watchEffect(() => {
  if (!isValueValid.value) {
    console.warn(
      "Value type does not match the 'multiple' prop. Please check the value provided to the Select component.",
    );
  }
});

const isInteractive = computed(() => !disabled && !readonly);
const hasErrorIcon = computed(() => isError && isInteractive.value);
const hasSelectedIcon = computed(
  () =>
    variant === "visibly-selected" &&
    !hasErrorIcon.value &&
    !multiple &&
    selectedValues.value.length > 0 &&
    isInteractive.value,
);
const hasClearButton = computed(() => showResetButton && selectedValues.value.length > 0 && isInteractive.value);
const iconSize = computed(() => (compactSpacing ? IconSize.s : IconSize.m));
const assistiveText = computed(() => (isError && errorMessage) || assistiveTextLabel);

const isOpen = ref(false);
const dropdownPosition = ref<"bottom" | "top">("bottom");
const dropdownWidth = ref<string>();

function toggle() {
  if (!isInteractive.value || !element.value) {
    return;
  }
  const { bottom, width: selectWidth } = element.value.getBoundingClientRect();
  dropdownPosition.value = window.innerHeight - bottom >= THRESHOLD_BOTTOM_POSITION ? "bottom" : "top";
  dropdownWidth.value = `${selectWidth}px`;
  element.value.focus();
  isOpen.value = !isOpen.value;
}

function handleKeyDown(event: KeyboardEvent) {
  // The buttons inside have their own keys.
  if (event.target !== element.value) {
    return;
  }
  if ([SPACE_KEY, ENTER_KEY].includes(event.key) || (event.key === ARROW_DOWN_KEY && !isOpen.value)) {
    event.preventDefault();
    toggle();
  }
}

function clear() {
  value.value = multiple ? [] : "";
  emit("clear");
  element.value?.focus();
}

function selectOption(optionValue: string) {
  if (!multiple) {
    value.value = optionValue;
    return;
  }
  value.value = selectedValues.value.includes(optionValue)
    ? selectedValues.value.filter((selectedValue) => selectedValue !== optionValue)
    : [...selectedValues.value, optionValue];
}

function removeOption(optionValue: string) {
  value.value = selectedValues.value.filter((selectedValue) => selectedValue !== optionValue);
  element.value?.focus();
}

const isAllSelected = computed(() => selectedValues.value.length === options.length);

function toggleAll() {
  value.value = isAllSelected.value ? [] : options.map((option) => option.value);
}
</script>

<template>
  <div
    v-if="isValueValid"
    :class="style['select-container']"
    :data-label-position="labelPosition"
    :style="{ width: typeof width === 'number' ? `${width}px` : width }"
    v-bind="$attrs"
  >
    <Label
      v-if="showLabel && labelPosition === 'side'"
      :id="labelId"
      :label="label"
      :required="required"
      :show-label-requirement="showLabelRequirement"
    />
    <div :class="style['select-header']">
      <Label
        v-if="showLabel && labelPosition === 'top'"
        :id="labelId"
        :label="label"
        :required="required"
        :show-label-requirement="showLabelRequirement"
      />
      <Dropdown
        v-model:is-open="isOpen"
        :id="dropdownId"
        :dropdown-id="dropdownId"
        :offset="SELECT_DROPDOWN_OFFSET"
        :auto-close="!multiple"
        :has-max-width="false"
        :max-height="maxHeight"
        :is-list="!$slots.body"
        :position="dropdownPosition"
        :style="{ width: dropdownWidth }"
      >
        <template #trigger>
          <div
            :id="selectId"
            ref="element"
            :class="style['select-wrapper']"
            role="combobox"
            :aria-haspopup="$slots.body ? 'dialog' : 'menu'"
            :aria-expanded="isOpen"
            :aria-controls="isOpen ? dropdownId : undefined"
            :aria-label="showLabel ? undefined : label"
            :aria-labelledby="showLabel ? labelId : undefined"
            :aria-describedby="assistiveText ? assistiveTextId : undefined"
            :aria-invalid="isError || undefined"
            :aria-required="required || undefined"
            :aria-disabled="disabled || undefined"
            :aria-readonly="readonly || undefined"
            :tabindex="isInteractive ? 0 : -1"
            :data-error="isError"
            :data-active="isOpen"
            :data-disabled="disabled"
            :data-read-only="readonly"
            :data-compact-spacing="compactSpacing"
            :data-multiple="multiple"
            :data-variant="variant"
            :data-has-value="!!currentValue"
            @click="toggle"
            @keydown="handleKeyDown"
          >
            <div :class="style['select-content']">
              <Icon v-if="hasErrorIcon" name="error" :class="style['error-icon']" :size="iconSize" />
              <Icon
                v-if="hasSelectedIcon"
                name="check-circle"
                appearance="filled"
                :class="style['selected-icon']"
                :size="iconSize"
              />
              <div :class="style['select-value']">
                <template v-if="displayedOption">
                  <div v-if="multiple" :class="style['select-multiple-values']">
                    <Chip
                      :id="`${selectId}-chip`"
                      :label="displayedOption.label"
                      type="input"
                      :disabled="!isInteractive"
                      @close="removeOption(displayedOption.value)"
                    />
                    <Badge
                      v-if="selectedValues.length > 1"
                      :count="selectedValues.length - 1"
                      content="number"
                      badge-type="brand"
                      size="m"
                      with-plus-sign
                    />
                  </div>
                  <div v-else :class="style['select-single-value-wrapper']" :data-variant="variant">
                    <span :class="style['select-single-value']" :data-variant="variant" :data-active="isOpen">
                      {{ displayedOption.label }}
                    </span>
                  </div>
                </template>
                <span v-else-if="placeholder && isInteractive" :class="style['select-placeholder']">
                  {{ placeholder }}
                </span>
              </div>
              <div :class="style['select-right-icons']">
                <IconButton
                  v-if="hasClearButton"
                  name="cancel"
                  size="s"
                  appearance="neutral"
                  hierarchy="transparent"
                  aria-label="Effacer la sélection"
                  :class="[style['icon-button'], style['clear-icon']]"
                  :data-active="isOpen"
                  @click.stop="clear"
                />
                <Icon
                  :name="isOpen ? 'arrow-chevron-up' : 'arrow-chevron-down'"
                  :class="[style['icon-button'], style['trigger-icon']]"
                  :data-active="isOpen"
                />
              </div>
            </div>
          </div>
        </template>
        <template v-if="$slots.header" #header><slot name="header" /></template>
        <slot name="body">
          <DropdownItem v-if="options.length === 0" label="Aucune option disponible" disabled />
          <DropdownItem
            v-if="withSelectAll && multiple && options.length > 0"
            label="Sélectionner tout"
            has-checkbox
            has-separator
            :is-selected="isAllSelected"
            :is-indeterminate="selectedValues.length > 0 && !isAllSelected"
            @click="toggleAll"
          />
          <DropdownItem
            v-for="option in options"
            :key="option.value"
            :label="option.label"
            :is-selected="selectedValues.includes(option.value)"
            :has-checkbox="multiple"
            @click="selectOption(option.value)"
          />
        </slot>
        <template v-if="$slots.footer" #footer><slot name="footer" /></template>
      </Dropdown>
      <AssistiveText
        v-if="assistiveText"
        :id="assistiveTextId"
        :label="assistiveText"
        :appearance="isError ? 'error' : assistiveAppearance"
        :show-icon="showAssistiveIcon"
        :href="assistiveTextLink"
      />
    </div>
  </div>
</template>

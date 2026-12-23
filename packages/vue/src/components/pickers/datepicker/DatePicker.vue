<script setup lang="ts">
import {
  DATEPICKER_DEFAULT_PLACEHOLDER,
  DATEPICKER_DEFAULT_WIDTH,
} from "@design-system-rte/core/components/datepicker/datepicker.constants";
import type { DatepickerProps as CoreDatepickerProps } from "@design-system-rte/core/components/datepicker/datepicker.interface";
import { getDatepickerCalendarButtonAriaLabel } from "@design-system-rte/core/components/datepicker/datepicker.utils";
import { computed, onMounted, ref, shallowRef, useId, watch } from "vue";

import { useContainerAttrs } from "../../../composables/useContainerAttrs";
import AssistiveText from "../../assistivetext/AssistiveText.vue";
import Dropdown from "../../dropdown/Dropdown.vue";
import Label from "../../label/Label.vue";
import BaseInputPicker from "../baseInputPicker/BaseInputPicker.vue";
import { isSameDayOrNull, toConstraints, toDayOrNull } from "../date-utils";
import { useDateField } from "../useDateField";

import style from "./DatePicker.module.scss";
import DatePickerMenu from "./datePickerMenu/DatePickerMenu.vue";

// labelId, labelPosition, showLabel, readOnly and isDisabled have no effect on the React component either.
interface DatePickerProps extends Omit<
  CoreDatepickerProps,
  | "id"
  | "value"
  | "onChange"
  | "onValidate"
  | "onCancel"
  | "labelId"
  | "labelPosition"
  | "showLabel"
  | "readOnly"
  | "isDisabled"
> {
  id?: string;
}

defineOptions({ inheritAttrs: false });

const {
  id,
  defaultValue,
  disabled,
  hasActions = true,
  cancelText = "",
  confirmText = "",
  todayText = "Aujourd'hui",
  minDate,
  maxDate,
  disabledDates,
  isError,
  errorMessage,
  assistiveTextLabel,
  assistiveAppearance = "description",
  width = DATEPICKER_DEFAULT_WIDTH,
  placeholder = DATEPICKER_DEFAULT_PLACEHOLDER,
} = defineProps<DatePickerProps>();

const value = defineModel<Date | null>("value");

const emit = defineEmits<{ validate: []; cancel: [] }>();

const { containerAttrs, inputAttrs } = useContainerAttrs();

// Function ref: a named ref to a component would end up in the published types.
const field = shallowRef<InstanceType<typeof BaseInputPicker> | null>(null);
function setField(instance: unknown) {
  field.value = instance as InstanceType<typeof BaseInputPicker> | null;
}
const element = computed<HTMLInputElement | null>(() => field.value?.element ?? null);
defineExpose({ element });

const generatedId = `datepicker-${useId()}`;
const inputId = computed(() => id ?? generatedId);
const assistiveTextId = computed(() => `${inputId.value}-assistive-text`);

const isOpen = ref(false);
const openingCount = ref(0);
const menuWidth = ref<string>();
const assistiveText = computed(() => (isOpen.value ? undefined : (isError && errorMessage) || assistiveTextLabel));

const constraints = computed(() => toConstraints({ minDate, maxDate, disabledDates }));
const date = shallowRef<Date | null>(toDayOrNull(value.value ?? defaultValue));
/** Date chosen in the calendar and not confirmed yet. */
const pendingDate = shallowRef<Date | null>(null);

const {
  displayValue,
  setDate: displayDate,
  handleInsertText,
  handleKeyDown,
  handleFocus,
  handleMouseDown,
  handleMouseUp,
  resetActiveSegment,
} = useDateField({ input: () => element.value, constraints: () => constraints.value, onEdit: updateValue });

displayDate(date.value);

function updateValue(newDate: Date | null) {
  if (!isSameDayOrNull(date.value, newDate)) {
    date.value = newDate;
    value.value = newDate;
  }
}

function setDate(newDate: Date | null) {
  displayDate(newDate);
  updateValue(newDate);
}

watch(value, (newValue) => {
  const newDate = toDayOrNull(newValue);
  // The incomplete dates being typed are kept: their value is null.
  if (newValue !== undefined && !isSameDayOrNull(date.value, newDate)) {
    date.value = newDate;
    displayDate(newDate);
  }
});

function clearWhenDisabled() {
  if (disabled) {
    isOpen.value = false;
    setDate(null);
  }
}
onMounted(clearWhenDisabled);
watch(() => disabled, clearWhenDisabled);

function open() {
  menuWidth.value = `${field.value?.container?.offsetWidth}px`;
  openingCount.value++;
  isOpen.value = true;
}

/** The calendar is closed by a choice: the focus goes back to its button. */
function close() {
  isOpen.value = false;
  field.value?.openButton?.focus({ preventScroll: true });
}

watch(isOpen, (isNowOpen) => {
  if (!isNowOpen && pendingDate.value) {
    pendingDate.value = null;
    displayDate(date.value);
  }
});

function preview(newDate: Date) {
  pendingDate.value = newDate;
  displayDate(newDate);
}

function selectDate(newDate: Date) {
  if (hasActions) {
    preview(newDate);
  } else {
    validate(newDate);
  }
}

function validate(newDate: Date | null) {
  if (newDate) {
    pendingDate.value = null;
    setDate(newDate);
  }
  emit("validate");
  close();
}

function cancel() {
  emit("cancel");
  close();
}

function reset() {
  setDate(null);
  resetActiveSegment();
  isOpen.value = false;
  element.value?.focus();
}

function handleFieldMouseUp() {
  isOpen.value = false;
  handleMouseUp();
}

function handleLeave() {
  if (!isOpen.value) {
    resetActiveSegment();
  }
}
</script>

<template>
  <div
    :class="style['rte-date-picker']"
    :style="{ minWidth: DATEPICKER_DEFAULT_WIDTH, width: typeof width === 'number' ? `${width}px` : width }"
    v-bind="containerAttrs"
  >
    <Label :html-for="inputId" :label="label" :required="required" :show-label-requirement="showLabelRequirement" />
    <Dropdown v-model:is-open="isOpen" :is-list="false" :offset="8" :style="{ width: menuWidth }">
      <template #trigger>
        <BaseInputPicker
          :id="inputId"
          :ref="setField"
          icon="calendar-month"
          :value="displayValue"
          :placeholder="placeholder"
          :is-open="isOpen"
          :is-active="isOpen"
          :is-error="isError"
          :disabled="disabled"
          :read-only="readonly"
          :required="required"
          :is-compact="isCompact"
          :fixed-width="false"
          :show-reset-icon="showResetIcon"
          :open-button-label="getDatepickerCalendarButtonAriaLabel(date)"
          :aria-describedby="assistiveText ? assistiveTextId : undefined"
          v-bind="inputAttrs"
          @open="open"
          @reset="reset"
          @input-focus="handleFocus"
          @leave="handleLeave"
          @keydown="handleKeyDown"
          @mousedown="handleMouseDown"
          @mouseup="handleFieldMouseUp"
          @insert-text="handleInsertText"
        />
      </template>
      <DatePickerMenu
        :key="openingCount"
        :selected-date="pendingDate ?? date"
        :constraints="constraints"
        :has-actions="hasActions"
        :cancel-text="cancelText.trim() || 'Annuler'"
        :confirm-text="confirmText.trim() || 'Confirmer'"
        :has-today-button="hasTodayButton"
        :today-text="todayText"
        @preview="preview"
        @select="selectDate"
        @cancel="cancel"
        @confirm="validate(pendingDate)"
      />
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
</template>

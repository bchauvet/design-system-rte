<script setup lang="ts">
import { DATEPICKER_DEFAULT_PLACEHOLDER } from "@design-system-rte/core/components/datepicker/datepicker.constants";
import {
  DATERANGEPICKER_DEFAULT_WIDTH,
  DATERANGEPICKER_MIN_WIDTH,
} from "@design-system-rte/core/components/daterangepicker/daterangepicker.constants";
import type {
  DateRangePickerProps as CoreDateRangePickerProps,
  DateRangePickerValue,
} from "@design-system-rte/core/components/daterangepicker/daterangepicker.interface";
import { computed, onMounted, ref, shallowRef, useId, useTemplateRef, watch } from "vue";

import AssistiveText from "../../assistivetext/AssistiveText.vue";
import Dropdown from "../../dropdown/Dropdown.vue";
import Icon from "../../icon/Icon.vue";
import Label from "../../label/Label.vue";
import BaseInputPicker from "../baseInputPicker/BaseInputPicker.vue";
import { isSameDayOrNull, toConstraints, toDayOrNull } from "../date-utils";
import { useDateField } from "../useDateField";

import style from "./DateRangePicker.module.scss";
import DateRangePickerMenu from "./dateRangePickerMenu/DateRangePickerMenu.vue";

type DateRange = [Date | null, Date | null];
type RangeBound = "start" | "end";

// labelPosition, showLabel and readOnly have no effect on the React component either.
interface DateRangePickerProps extends Omit<
  CoreDateRangePickerProps,
  | "id"
  | "value"
  | "defaultValue"
  | "onChange"
  | "onValidate"
  | "onCancel"
  | "labelId"
  | "labelPosition"
  | "showLabel"
  | "readOnly"
> {
  id?: string;
  defaultValue?: DateRangePickerValue;
}

defineOptions({ inheritAttrs: false });

const {
  id,
  defaultValue,
  disabled,
  hasAction,
  todayText = "Aujourd'hui",
  minDate,
  maxDate,
  disabledDates,
  isError,
  errorMessage,
  assistiveTextLabel,
  assistiveAppearance = "description",
  width = DATERANGEPICKER_DEFAULT_WIDTH,
  placeholder = DATEPICKER_DEFAULT_PLACEHOLDER,
} = defineProps<DateRangePickerProps>();

const value = defineModel<DateRangePickerValue>("value");

const emit = defineEmits<{ validate: []; cancel: [] }>();

const generatedId = `date-range-picker-${useId()}`;
const pickerId = computed(() => id ?? generatedId);
const labelId = computed(() => `${pickerId.value}-label`);
const assistiveTextId = computed(() => `${pickerId.value}-assistive-text`);

const isOpen = ref(false);
const openingCount = ref(0);
const menuWidth = ref<string>();
const assistiveText = computed(() => (isOpen.value ? undefined : (isError && errorMessage) || assistiveTextLabel));

const constraints = computed(() => toConstraints({ minDate, maxDate, disabledDates }));
const range = shallowRef<DateRange>(toRange(value.value ?? defaultValue));

/** Date chosen by the next click in the calendar. */
const selectionMode = ref<RangeBound>("start");
const isSelecting = ref(false);
let rangeBeforeOpening = range.value;

const inputs = useTemplateRef<HTMLDivElement>("inputs");
/** The two fields are highlighted together. */
const hasFocus = ref(false);
const boundFields = {
  start: createBoundField("start", {
    label: "Date de début",
    openButtonLabel: "Ouvrir le sélecteur de date de début",
  }),
  end: createBoundField("end", {
    label: "Date de fin",
    openButtonLabel: "Ouvrir le sélecteur de date de fin",
  }),
};
const fieldList = [boundFields.start, boundFields.end];
let lastUsedField = boundFields.start;

const startElement = computed<HTMLInputElement | null>(() => boundFields.start.component.value?.element ?? null);
const endElement = computed<HTMLInputElement | null>(() => boundFields.end.component.value?.element ?? null);
defineExpose({ startElement, endElement });

displayRange();

function createBoundField(bound: RangeBound, labels: { label: string; openButtonLabel: string }) {
  // Function ref: a named ref to a component would end up in the published types.
  const component = shallowRef<InstanceType<typeof BaseInputPicker> | null>(null);
  const dateField = useDateField({
    input: () => component.value?.element ?? null,
    constraints: () => constraints.value,
    onEdit: (date) => updateValue(bound === "start" ? [date, range.value[1]] : [range.value[0], date]),
  });
  return {
    ...dateField,
    ...labels,
    bound,
    component,
    setComponent: (instance: unknown) => {
      component.value = instance as InstanceType<typeof BaseInputPicker> | null;
    },
  };
}

function toRange(newValue: DateRangePickerValue | undefined): DateRange {
  return [toDayOrNull(newValue?.[0]), toDayOrNull(newValue?.[1])];
}

function isSameRange(first: DateRange, second: DateRange): boolean {
  return isSameDayOrNull(first[0], second[0]) && isSameDayOrNull(first[1], second[1]);
}

function displayRange() {
  boundFields.start.setDate(range.value[0]);
  boundFields.end.setDate(range.value[1]);
}

function updateValue(newRange: DateRange) {
  if (!isSameRange(range.value, newRange)) {
    range.value = newRange;
    value.value = newRange;
  }
}

function setRange(newRange: DateRange) {
  updateValue(newRange);
  displayRange();
}

watch(value, (newValue) => {
  const newRange = toRange(newValue);
  // The incomplete dates being typed are kept: their value is null.
  if (newValue !== undefined && !isSameRange(range.value, newRange)) {
    range.value = newRange;
    displayRange();
  }
});

function clearWhenDisabled() {
  if (!disabled) {
    return;
  }
  isOpen.value = false;
  const isEmpty = range.value.every((date) => date === null);
  range.value = [null, null];
  displayRange();
  if (!isEmpty) {
    value.value = null;
  }
}
onMounted(clearWhenDisabled);
watch(() => disabled, clearWhenDisabled);

function toggle(field: typeof lastUsedField) {
  lastUsedField = field;
  if (isOpen.value) {
    closeFromOutside();
    return;
  }
  const isEndMissing = !!range.value[0] && !range.value[1];
  selectionMode.value = isEndMissing ? "end" : field.bound;
  isSelecting.value = isEndMissing;
  rangeBeforeOpening = range.value;
  menuWidth.value = `${inputs.value?.offsetWidth}px`;
  openingCount.value++;
  isOpen.value = true;
}

/** The calendar is closed by a choice: the focus goes back to its button. */
function close() {
  isOpen.value = false;
  lastUsedField.component.value?.openButton?.focus({ preventScroll: true });
}

function closeFromOutside() {
  if (!isOpen.value) {
    return;
  }
  isOpen.value = false;
  if (hasAction && !isSameRange(rangeBeforeOpening, range.value)) {
    restoreRange();
  }
}

function restoreRange() {
  setRange(rangeBeforeOpening);
  emit("cancel");
}

function cancel() {
  restoreRange();
  close();
}

function validate() {
  emit("validate");
  close();
}

function selectDate(date: Date) {
  const [start, end] = range.value;
  isSelecting.value = true;

  if (selectionMode.value === "end" && !(start && date < start)) {
    setRange([start, date]);
    selectionMode.value = "start";
  } else if (selectionMode.value === "start" && !start && end && date <= end) {
    setRange([date, end]);
  } else {
    setRange([date, null]);
    selectionMode.value = "end";
  }

  if (!hasAction && range.value[0] && range.value[1]) {
    validate();
  }
}

/** Without its start date, the range is cleared. */
function reset(field: typeof lastUsedField) {
  setRange(field.bound === "start" ? [null, null] : [range.value[0], null]);
  field.resetActiveSegment();
  isOpen.value = false;
  field.component.value?.element?.focus();
}

function handleMouseDown(field: typeof lastUsedField) {
  closeFromOutside();
  field.handleMouseDown();
}
</script>

<template>
  <div :class="style['date-range-picker']" :style="{ width, minWidth: DATERANGEPICKER_MIN_WIDTH }" v-bind="$attrs">
    <Label
      :id="labelId"
      :html-for="`${pickerId}-start-input`"
      :label="label"
      :required="required"
      :show-label-requirement="showLabelRequirement"
    />
    <div :class="style['date-range-picker-dropdown']">
      <Dropdown
        :is-open="isOpen"
        :is-list="false"
        :offset="8"
        :has-max-width="false"
        :style="{ width: menuWidth }"
        @close="closeFromOutside"
      >
        <template #trigger>
          <div
            ref="inputs"
            :class="style['date-range-picker-inputs']"
            role="group"
            :aria-labelledby="labelId"
            :data-is-disabled="disabled || undefined"
            @focusin="hasFocus = true"
            @focusout="hasFocus = false"
          >
            <template v-for="field in fieldList" :key="field.bound">
              <Icon
                v-if="field.bound === 'end'"
                name="arrow-double-right"
                :size="20"
                :class="style['date-range-picker-separator']"
              />
              <span :id="`${pickerId}-${field.bound}-label`" :class="style['visually-hidden']">{{ field.label }}</span>
              <div :class="style['date-range-picker-field']">
                <BaseInputPicker
                  :id="`${pickerId}-${field.bound}-input`"
                  :ref="field.setComponent"
                  icon="calendar-month"
                  :value="field.displayValue.value"
                  :placeholder="placeholder"
                  :is-open="isOpen && lastUsedField === field"
                  :is-active="hasFocus"
                  :is-error="isError"
                  :disabled="disabled"
                  :read-only="readonly"
                  :required="required"
                  :is-compact="isCompact"
                  :fixed-width="false"
                  :show-reset-icon="showResetIcon"
                  :open-button-label="field.openButtonLabel"
                  :aria-labelledby="`${labelId} ${pickerId}-${field.bound}-label`"
                  :aria-describedby="assistiveText ? assistiveTextId : undefined"
                  @open="toggle(field)"
                  @reset="reset(field)"
                  @input-focus="field.handleFocus"
                  @leave="field.resetActiveSegment"
                  @keydown="field.handleKeyDown"
                  @mousedown="handleMouseDown(field)"
                  @mouseup="field.handleMouseUp"
                  @insert-text="field.handleInsertText"
                />
              </div>
            </template>
          </div>
        </template>
        <DateRangePickerMenu
          :key="openingCount"
          :range="range"
          :selection-mode="selectionMode"
          :is-selecting="isSelecting"
          :is-open="isOpen"
          :constraints="constraints"
          :has-actions="hasAction"
          :has-today-button="hasTodayButton"
          :today-text="todayText"
          @select="selectDate"
          @cancel="cancel"
          @confirm="validate"
        />
      </Dropdown>
    </div>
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

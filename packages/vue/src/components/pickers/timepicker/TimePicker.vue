<script setup lang="ts">
import {
  DEFAULT_TIME_INPUT_VALUE,
  TIME_PICKER_WARN_ERROR_WITHOUT_ASSISTIVE_TEXT,
  TIME_PICKER_WARN_READ_ONLY_INCOMPLETE_VALUE,
  TIME_SEGMENT_MAX_VALUE,
  TIME_SEGMENT_MIN_VALUE,
  TIME_SEGMENT_ORDER,
  TimeSegmentEnum,
} from "@design-system-rte/core/components/timepicker/timepicker.constants";
import type {
  TimeFormat,
  TimePickerProps as CoreTimePickerProps,
} from "@design-system-rte/core/components/timepicker/timepicker.interface";
import {
  buildDisplayValue,
  computeTimeSegmentRanges,
  formatNumberToDigitValue,
} from "@design-system-rte/core/components/timepicker/timepicker.utils";
import { ESCAPE_KEY } from "@design-system-rte/core/constants/keyboard/keyboard.constants";
import { computed, ref, shallowRef, useId, useTemplateRef, watch, watchEffect } from "vue";

import { useContainerAttrs } from "../../../composables/useContainerAttrs";
import { useFocusTrap } from "../../../composables/useFocusTrap";
import AssistiveText from "../../assistivetext/AssistiveText.vue";
import Dropdown from "../../dropdown/Dropdown.vue";
import Label from "../../label/Label.vue";
import BaseInputPicker from "../baseInputPicker/BaseInputPicker.vue";
import { useSegmentedInput } from "../useSegmentedInput";

import style from "./TimePicker.module.scss";
import TimePickerDigit from "./timepickerDigit/TimePickerDigit.vue";

const { HOURS, MINUTES, SECONDS } = TimeSegmentEnum;

interface TimePickerProps extends Omit<CoreTimePickerProps, "id" | "value" | "onChange" | "labelId" | "readonly"> {
  id?: string;
  required?: boolean;
}

defineOptions({ inheritAttrs: false });

const {
  id,
  defaultValue,
  showLabel = true,
  disabled,
  readOnly,
  isHourReadOnly,
  isMinuteReadOnly,
  isSecondReadOnly,
  hourIncrement = 1,
  minuteIncrement = 1,
  secondIncrement = 1,
  displaySeconds = true,
  isError,
  errorMessage,
  assistiveTextLabel,
  assistiveAppearance = "description",
} = defineProps<TimePickerProps>();

const value = defineModel<TimeFormat>("value");

const { containerAttrs, inputAttrs } = useContainerAttrs();

// Function ref: a named ref to a component would end up in the published types.
const field = shallowRef<InstanceType<typeof BaseInputPicker> | null>(null);
function setField(instance: unknown) {
  field.value = instance as InstanceType<typeof BaseInputPicker> | null;
}
const element = computed<HTMLInputElement | null>(() => field.value?.element ?? null);
defineExpose({ element });

const generatedId = `time-picker-${useId()}`;
const inputId = computed(() => id ?? generatedId);
const assistiveTextId = computed(() => `${inputId.value}-assistive-text`);

const isOpen = ref(false);
const menuWidth = ref<string>();
const menu = useTemplateRef<HTMLDivElement>("menu");
useFocusTrap(menu, () => isOpen.value);

const fullAssistiveText = computed(() => (isError && errorMessage) || assistiveTextLabel);
const assistiveText = computed(() => (isOpen.value ? undefined : fullAssistiveText.value));

const time = shallowRef<TimeFormat>({ ...(value.value ?? defaultValue ?? DEFAULT_TIME_INPUT_VALUE) });
const isTimeEmpty = computed(() => segments.value.every((segment) => !time.value[segment]));

const segments = computed(() => TIME_SEGMENT_ORDER.filter((segment) => displaySeconds || segment !== SECONDS));
const digits = computed(() =>
  [
    { segment: HOURS, unit: "h" as const, label: "heures" },
    { segment: MINUTES, unit: "m" as const, label: "minutes" },
    { segment: SECONDS, unit: "s" as const, label: "secondes" },
  ].filter(({ segment }) => segments.value.includes(segment)),
);

const {
  activeSegment,
  handleInsertText,
  handleKeyDown,
  handleFocus,
  handleMouseDown,
  handleMouseUp,
  resetActiveSegment,
} = useSegmentedInput<TimeSegmentEnum>({
  input: () => element.value,
  // The next segment cannot be displayed while the field is empty.
  segments: () => (isTimeEmpty.value ? [HOURS] : segments.value),
  displayValue: getDisplayValue,
  getRange: (segment) => computeTimeSegmentRanges(time.value)[segment],
  getLimits: (segment) => ({ min: TIME_SEGMENT_MIN_VALUE, max: TIME_SEGMENT_MAX_VALUE[segment], length: 2 }),
  getValue: (segment) => time.value[segment],
  setValue: setSegment,
  stepValue,
  isSegmentReadOnly,
});
const displayValue = computed(() => (disabled ? "" : getDisplayValue(activeSegment.value)));

function getDisplayValue(segment: TimeSegmentEnum): string {
  return buildDisplayValue({ vals: time.value, activeSegment: segment, displaySeconds });
}

function isSegmentReadOnly(segment: TimeSegmentEnum): boolean {
  return { [HOURS]: isHourReadOnly, [MINUTES]: isMinuteReadOnly, [SECONDS]: isSecondReadOnly }[segment];
}

function setTime(newTime: TimeFormat) {
  if (TIME_SEGMENT_ORDER.some((segment) => newTime[segment] !== time.value[segment])) {
    time.value = newTime;
    value.value = newTime;
  }
}

function setSegment(segment: TimeSegmentEnum, segmentValue: string) {
  const newTime = { ...time.value, [segment]: segmentValue };
  if (!displaySeconds) {
    newTime.ss = newTime.hh || newTime.mm ? newTime.ss || "00" : "";
  }
  setTime(newTime);
}

function stepValue(segment: TimeSegmentEnum, direction: 1 | -1) {
  const increment = { [HOURS]: hourIncrement, [MINUTES]: minuteIncrement, [SECONDS]: secondIncrement }[segment];
  const max = TIME_SEGMENT_MAX_VALUE[segment];
  const currentValue = time.value[segment];
  let newValue = Number(currentValue) + direction * increment;

  if (newValue > max || (!currentValue && direction === 1)) {
    newValue = TIME_SEGMENT_MIN_VALUE;
  } else if (newValue < TIME_SEGMENT_MIN_VALUE) {
    newValue = max - (max % increment);
  }
  setSegment(segment, formatNumberToDigitValue(newValue));
}

function typeSegment(segment: TimeSegmentEnum, typedValue: string) {
  setSegment(
    segment,
    Number(typedValue) > TIME_SEGMENT_MAX_VALUE[segment] ? `${TIME_SEGMENT_MAX_VALUE[segment]}` : typedValue,
  );
}

/** Gives two digits to every segment. */
function completeTime() {
  setTime({
    hh: formatNumberToDigitValue(Number(time.value.hh)),
    mm: formatNumberToDigitValue(Number(time.value.mm)),
    ss: formatNumberToDigitValue(Number(time.value.ss)),
  });
}

watch(value, (newValue) => {
  if (newValue) {
    time.value = { ...newValue };
  }
});

watch(
  () => disabled || readOnly,
  (isLocked) => {
    if (isLocked) {
      isOpen.value = false;
    }
  },
);

const invalidUsage = computed(() => {
  if (readOnly && segments.value.some((segment) => !time.value[segment])) {
    return TIME_PICKER_WARN_READ_ONLY_INCOMPLETE_VALUE;
  }
  return isError && !fullAssistiveText.value ? TIME_PICKER_WARN_ERROR_WITHOUT_ASSISTIVE_TEXT : undefined;
});
watchEffect(() => {
  if (invalidUsage.value) {
    console.warn(invalidUsage.value);
  }
});

function toggle() {
  if (!isOpen.value) {
    completeTime();
    menuWidth.value = `${field.value?.container?.offsetWidth}px`;
  }
  isOpen.value = !isOpen.value;
}

function handleMenuKeyDown(event: KeyboardEvent) {
  if (event.key === ESCAPE_KEY) {
    event.preventDefault();
    isOpen.value = false;
  }
}

function reset() {
  setTime({ ...DEFAULT_TIME_INPUT_VALUE });
  resetActiveSegment();
  element.value?.focus();
}

function handleFieldMouseUp() {
  isOpen.value = false;
  handleMouseUp();
}
</script>

<template>
  <div v-if="!invalidUsage" v-bind="containerAttrs">
    <Label
      v-if="showLabel"
      :html-for="inputId"
      :label="label"
      :required="required"
      :show-label-requirement="showLabelRequirement"
    />
    <Dropdown v-model:is-open="isOpen" :is-list="false" :offset="8" :style="{ width: menuWidth }">
      <template #trigger>
        <BaseInputPicker
          :id="inputId"
          :ref="setField"
          icon="clock"
          :value="displayValue"
          :placeholder="placeholder"
          :is-open="isOpen"
          :is-active="isOpen"
          :is-error="isError"
          :disabled="disabled"
          :read-only="readOnly"
          :required="required"
          :is-compact="isCompact"
          :show-reset-icon="showResetIcon"
          open-button-label="Ouvrir le sélecteur d'heure"
          :aria-label="showLabel ? undefined : label"
          :aria-describedby="assistiveText ? assistiveTextId : undefined"
          v-bind="inputAttrs"
          @open="toggle"
          @reset="reset"
          @input-focus="handleFocus"
          @leave="resetActiveSegment"
          @keydown="handleKeyDown"
          @mousedown="handleMouseDown"
          @mouseup="handleFieldMouseUp"
          @insert-text="handleInsertText"
        />
      </template>
      <div
        ref="menu"
        :class="style['rte-time-picker-dropdown']"
        role="dialog"
        aria-modal="true"
        aria-label="Choisir une heure"
        @keydown="handleMenuKeyDown"
      >
        <TimePickerDigit
          v-for="(digit, index) in digits"
          :key="digit.segment"
          :value="time[digit.segment]"
          :label="digit.label"
          :unit="digit.unit"
          :with-separator="index < digits.length - 1"
          :read-only="isSegmentReadOnly(digit.segment)"
          @input="typeSegment(digit.segment, $event)"
          @step="stepValue(digit.segment, $event)"
          @leave="completeTime"
        />
      </div>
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

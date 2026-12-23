<script setup lang="ts">
import {
  NUMBER_INPUT_DEFAULT_APPEARANCE,
  NUMBER_INPUT_DEFAULT_INCREMENT_POSITION,
  NUMBER_INPUT_DEFAULT_LOCALE,
  NUMBER_INPUT_DEFAULT_MIN,
} from "@design-system-rte/core/components/number-input/number-input.constants";
import type { NumberInputProps as CoreNumberInputProps } from "@design-system-rte/core/components/number-input/number-input.interface";
import {
  assertNumberInputAccessibleName,
  formatNumberInputDisplayValue,
  getDecimalSeparator,
  getInitialNumberInputDisplayText,
  getNumberInputAriaValueNow,
  getNumberInputAriaValueText,
  getNumberInputDisplayText,
  getNumberInputFieldA11y,
  getNumberInputMode,
  getNumberInputStepperFallbackValue,
  getNumberInputValidationView,
  getRangeErrorMessage,
  getStepperCapabilities,
  normalizeDecimalPrecision,
  parseNumericText,
  resolveNumberInputStep,
  resolveNumberInputWidth,
  sanitizeNumberInputText,
  stepValue,
  type StepDirection,
} from "@design-system-rte/core/components/number-input/number-input.utils";
import { ARROW_DOWN_KEY, ARROW_UP_KEY, ENTER_KEY } from "@design-system-rte/core/constants/keyboard/keyboard.constants";
import { computed, nextTick, ref, useId, useTemplateRef, watch } from "vue";

import { useContainerAttrs } from "../../composables/useContainerAttrs";
import AssistiveText from "../assistivetext/AssistiveText.vue";
import Label from "../label/Label.vue";

import style from "./NumberInput.module.scss";
import NumberInputStepper from "./NumberInputStepper.vue";

// The omitted props have no effect on the React component either.
interface NumberInputProps extends Omit<
  CoreNumberInputProps,
  | "id"
  | "label"
  | "value"
  | "onChange"
  | "hasLabel"
  | "hasUnit"
  | "hasAssistiveText"
  | "labelId"
  | "showLabel"
  | "assistiveTextLink"
  | "readonly"
  | "showResetIcon"
> {
  id?: string;
  label?: string;
  ariaLabel?: string;
  ariaLabelledby?: string;
}

defineOptions({ inheritAttrs: false });

const {
  id,
  label = "",
  labelPosition = "top",
  appearance = NUMBER_INPUT_DEFAULT_APPEARANCE,
  incrementPosition = NUMBER_INPUT_DEFAULT_INCREMENT_POSITION,
  unit = "",
  assistiveTextLabel = "",
  assistiveAppearance = "description",
  isError,
  errorMessage = "",
  disabled,
  readOnly,
  min = NUMBER_INPUT_DEFAULT_MIN,
  max,
  step,
  decimalPrecision,
  locale = NUMBER_INPUT_DEFAULT_LOCALE,
  defaultValue,
  width,
  rangeErrorMessages,
  ariaLabel = "",
  ariaLabelledby = "",
} = defineProps<NumberInputProps>();

const value = defineModel<number | null>("value");

const { containerAttrs, inputAttrs } = useContainerAttrs();

const element = useTemplateRef<HTMLInputElement>("element");
defineExpose({ element });

const generatedId = `number-input-${useId()}`;
const inputId = computed(() => id ?? generatedId);
const displayedLabel = computed(() => label.trim());
const isFocused = ref(false);

const precision = computed(() => normalizeDecimalPrecision(decimalPrecision));

const displayText = ref(
  getInitialNumberInputDisplayText({ value: value.value, defaultValue, decimalPrecision: precision.value, locale }),
);
const parsedValue = computed(() => parseNumericText(displayText.value, getDecimalSeparator(locale)));

const validationView = computed(() =>
  getNumberInputValidationView({
    hasCustomError: isError,
    errorMessage,
    rangeErrorMessage: getRangeErrorMessage({ value: parsedValue.value, min, max, messages: rangeErrorMessages }),
    assistiveText: assistiveTextLabel,
  }),
);
const fieldA11y = computed(() =>
  getNumberInputFieldA11y({
    id: inputId.value,
    hasVisibleLabel: !!displayedLabel.value,
    ariaLabel,
    ariaLabelledby,
    visibleAssistiveText: validationView.value.visibleAssistiveText,
  }),
);

const stepperFallbackValue = computed(() => getNumberInputStepperFallbackValue(defaultValue ?? undefined, min));
const stepperCapabilities = computed(() =>
  getStepperCapabilities({
    isDisabled: disabled,
    readOnly: !!readOnly,
    parsedValue: parsedValue.value,
    fallbackValue: stepperFallbackValue.value,
    min,
    max,
  }),
);

watch(
  [displayedLabel, () => ariaLabel, () => ariaLabelledby],
  () => assertNumberInputAccessibleName({ hasVisibleLabel: !!displayedLabel.value, ariaLabel, ariaLabelledby }),
  { immediate: true },
);

function displayValue(newValue: number | null) {
  displayText.value = formatNumberInputDisplayValue(newValue, precision.value, locale);
}

// A value coming back unchanged from the parent must not reformat the text being typed.
watch(value, (newValue) => {
  if (newValue !== undefined && newValue !== parsedValue.value && !Number.isNaN(newValue)) {
    displayValue(newValue);
  }
});
watch([precision, () => locale], () => displayValue(value.value ?? parsedValue.value));

async function updateValue(newValue: number | null) {
  value.value = newValue;
  await nextTick();
  // The parent has not accepted the change.
  if (value.value !== undefined && value.value !== newValue) {
    displayValue(value.value);
  }
}

function stepBy(direction: StepDirection) {
  const newValue = stepValue({
    value: parsedValue.value,
    step: resolveNumberInputStep(step),
    direction,
    bounds: { min, max },
    decimalPrecision: precision.value,
    fallbackValue: stepperFallbackValue.value,
  });
  displayValue(newValue);
  updateValue(newValue);
}

function handleStepperClick(direction: StepDirection) {
  stepBy(direction);
  element.value?.focus();
}

function handleInput(event: Event) {
  const input = event.target as HTMLInputElement;
  const { displayedValue, parsedValue: newValue } = sanitizeNumberInputText({
    text: input.value,
    locale,
    decimalPrecision: precision.value,
    min,
  });
  input.value = displayedValue;
  displayText.value = displayedValue;
  updateValue(newValue);
}

function handleBlur() {
  isFocused.value = false;
  if (parsedValue.value === null && displayText.value === "" && defaultValue !== undefined) {
    displayValue(defaultValue);
    updateValue(defaultValue);
  } else {
    displayValue(parsedValue.value);
  }
}

function handleKeyDown(event: KeyboardEvent) {
  if (disabled || readOnly) {
    return;
  }
  if (event.key === ARROW_UP_KEY || event.key === ARROW_DOWN_KEY) {
    event.preventDefault();
    stepBy(event.key === ARROW_UP_KEY ? "up" : "down");
  } else if (event.key === ENTER_KEY) {
    element.value?.blur();
  }
}

function handleWheel(event: WheelEvent) {
  if (document.activeElement !== element.value || disabled || readOnly) {
    return;
  }
  event.preventDefault();
  if (event.deltaY !== 0) {
    stepBy(event.deltaY < 0 ? "up" : "down");
  }
}
</script>

<template>
  <div
    v-bind="containerAttrs"
    :class="style.container"
    :data-label-position="labelPosition"
    :data-disabled="disabled || undefined"
    :data-compact-spacing="compactSpacing || undefined"
    :style="{ width: resolveNumberInputWidth(width) }"
  >
    <div v-if="displayedLabel" :class="style.text">
      <Label
        :id="`input-label-${inputId}`"
        :label="displayedLabel"
        :html-for="inputId"
        :required="required"
        :show-label-requirement="showLabelRequirement"
      />
    </div>
    <div :class="style.inputContainer">
      <div :class="style.input" :data-disabled="disabled || undefined" :data-read-only="readOnly || undefined">
        <div
          :class="style.numberInputLayout"
          role="group"
          :data-increment-position="incrementPosition"
          :data-appearance="appearance"
          :aria-labelledby="fieldA11y.ariaLabelledby ?? undefined"
          :aria-label="fieldA11y.ariaLabel ?? undefined"
        >
          <NumberInputStepper
            v-if="incrementPosition === 'sides'"
            type="decrement"
            :appearance="appearance"
            :compact-spacing="compactSpacing"
            :disabled="!stepperCapabilities.canDecrement"
            @click="handleStepperClick('down')"
          />
          <div
            :class="[
              style.numberInputControl,
              {
                [style.numberInputControlError]: validationView.showErrorState,
                [style.numberInputControlDisabled]: disabled,
                [style.numberInputControlReadOnly]: readOnly,
                [style.numberInputControlHighlighted]: isFocused,
              },
            ]"
          >
            <div :class="style.numberInputValue">
              <input
                :id="inputId"
                ref="element"
                v-bind="inputAttrs"
                :name="name || undefined"
                :class="style.numberInputField"
                type="text"
                role="spinbutton"
                :inputmode="getNumberInputMode(precision)"
                :value="getNumberInputDisplayText(disabled, displayText)"
                :placeholder="placeholder"
                :readonly="readOnly"
                :disabled="disabled"
                :aria-valuemin="min"
                :aria-valuemax="max"
                :aria-valuenow="getNumberInputAriaValueNow(disabled, parsedValue) ?? undefined"
                :aria-valuetext="getNumberInputAriaValueText({ isDisabled: disabled, displayText, unit }) ?? undefined"
                :aria-invalid="validationView.showErrorState || undefined"
                :aria-readonly="readOnly || undefined"
                :aria-required="required || undefined"
                :aria-labelledby="fieldA11y.ariaLabelledby ?? undefined"
                :aria-label="fieldA11y.ariaLabel ?? undefined"
                :aria-describedby="fieldA11y.ariaDescribedby ?? undefined"
                @input="handleInput"
                @focus="isFocused = true"
                @blur="handleBlur"
                @keydown="handleKeyDown"
                @wheel="handleWheel"
              />
              <span v-if="unit" :class="style.numberInputUnit" aria-hidden="true">{{ unit }}</span>
            </div>
          </div>
          <NumberInputStepper
            v-if="incrementPosition === 'sides'"
            type="increment"
            :appearance="appearance"
            :compact-spacing="compactSpacing"
            :disabled="!stepperCapabilities.canIncrement"
            @click="handleStepperClick('up')"
          />
          <div v-else :class="style.numberInputSteppersRight">
            <NumberInputStepper
              type="decrement"
              :appearance="appearance"
              :compact-spacing="compactSpacing"
              :disabled="!stepperCapabilities.canDecrement"
              @click="handleStepperClick('down')"
            />
            <NumberInputStepper
              type="increment"
              :appearance="appearance"
              :compact-spacing="compactSpacing"
              :disabled="!stepperCapabilities.canIncrement"
              @click="handleStepperClick('up')"
            />
          </div>
        </div>
      </div>
      <AssistiveText
        v-if="validationView.visibleAssistiveText"
        :id="`${inputId}-assistive-text`"
        :label="validationView.visibleAssistiveText"
        :appearance="validationView.showErrorState ? 'error' : assistiveAppearance"
        :show-icon="validationView.showErrorState || showAssistiveIcon"
      />
    </div>
  </div>
</template>

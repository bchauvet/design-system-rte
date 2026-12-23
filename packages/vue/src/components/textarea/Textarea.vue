<script setup lang="ts">
import type { TextareaProps as CoreTextareaProps } from "@design-system-rte/core/components/textarea/textarea.interface";
import { computed, ref, useId, useTemplateRef, watch } from "vue";

import { useContainerAttrs } from "../../composables/useContainerAttrs";
import AssistiveText from "../assistivetext/AssistiveText.vue";
import Label from "../label/Label.vue";

import style from "./Textarea.module.scss";

interface TextareaProps extends Omit<CoreTextareaProps, "value" | "showHandleIcon" | "showScrollBar"> {
  id?: string;
  maxLength?: number;
  disabled?: boolean;
  readOnly?: boolean;
  placeholder?: string;
  ariaLabelledby?: string;
}

defineOptions({ inheritAttrs: false });

const {
  id,
  labelPosition = "top",
  resizeable = true,
  width = "350px",
  showCounter,
  maxLength,
  defaultValue,
  assistiveTextLabel,
  assistiveTextAppearance = "description",
  errorMessage,
} = defineProps<TextareaProps>();

const value = defineModel<string>("value");

const { containerAttrs, inputAttrs } = useContainerAttrs();

const element = useTemplateRef<HTMLTextAreaElement>("element");
defineExpose({ element });

const generatedId = `textarea-${useId()}`;
const textareaId = computed(() => id ?? generatedId);
const assistiveTextId = computed(() => `${textareaId.value}-assistive-text`);

const isInvalid = computed(() => [true, "true"].includes(inputAttrs.value["aria-invalid"] as string | boolean));
const displayedAssistiveText = computed(() => (isInvalid.value && errorMessage) || assistiveTextLabel);
const displayedAppearance = computed(() => (isInvalid.value ? "error" : assistiveTextAppearance));

const displayCounter = computed(() => showCounter && !!maxLength);

// As in TextInput, the field shows what is typed even if the parent has not updated the value yet.
const textareaValue = ref(value.value ?? defaultValue ?? "");
watch(value, (newValue) => {
  if (newValue !== undefined) {
    textareaValue.value = newValue;
  }
});

function handleInput(event: Event) {
  textareaValue.value = (event.target as HTMLTextAreaElement).value;
  value.value = textareaValue.value;
}

function handleBlur() {
  element.value?.scrollTo({ top: 0 });
}
</script>

<template>
  <div v-bind="containerAttrs" :style="{ width: typeof width === 'number' ? `${width}px` : width }">
    <div :class="style.container" :data-label-position="labelPosition">
      <Label
        v-if="label && labelPosition === 'side'"
        :id="labelId"
        :html-for="textareaId"
        :required="required"
        :label="label"
        :show-label-requirement="showLabelRequirement"
      />
      <div :class="style['top-position-container']" :data-label-position="labelPosition">
        <div :class="style['header-container']" :data-label-position="labelPosition">
          <Label
            v-if="label && labelPosition === 'top'"
            :id="labelId"
            :html-for="textareaId"
            :required="required"
            :label="label"
            :show-label-requirement="showLabelRequirement"
          />
          <span v-if="displayCounter" :class="style['character-counter']">
            {{ textareaValue.length }}/{{ maxLength }}
          </span>
        </div>
        <div :class="style['textarea-container']" :data-label-position="labelPosition">
          <textarea
            :id="textareaId"
            ref="element"
            :class="style.textarea"
            :data-resizeable="resizeable"
            :data-assistive-text-appearance="displayedAppearance"
            :aria-labelledby="labelId || ariaLabelledby"
            :aria-describedby="displayedAssistiveText ? assistiveTextId : undefined"
            :maxlength="maxLength"
            :value="textareaValue"
            :placeholder="disabled || readOnly ? undefined : placeholder"
            :disabled="disabled"
            :readonly="readOnly"
            :required="required"
            v-bind="inputAttrs"
            @input="handleInput"
            @blur="handleBlur"
          />
          <AssistiveText
            v-if="displayedAssistiveText"
            :id="assistiveTextId"
            :label="displayedAssistiveText"
            :appearance="displayedAppearance"
            show-icon
            :href="assistiveTextLink"
          />
        </div>
      </div>
    </div>
  </div>
</template>

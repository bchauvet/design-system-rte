<script setup lang="ts">
import { computed, shallowRef, useTemplateRef } from "vue";

import Icon from "../../icon/Icon.vue";
import IconButton from "../../iconButton/IconButton.vue";

import style from "./BaseInputPicker.module.scss";

defineOptions({ inheritAttrs: false });

const {
  fixedWidth = true,
  value,
  disabled,
  readOnly,
  showResetIcon,
} = defineProps<{
  id: string;
  value: string;
  icon: string;
  isOpen: boolean;
  openButtonLabel: string;
  /** Keeps the focused style while the focus is in the menu. */
  isActive?: boolean;
  isError?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  required?: boolean;
  isCompact?: boolean;
  fixedWidth?: boolean;
  placeholder?: string;
  showResetIcon?: boolean;
  ariaLabel?: string;
  ariaLabelledby?: string;
  ariaDescribedby?: string;
}>();

const emit = defineEmits<{
  open: [];
  reset: [];
  inputFocus: [];
  /** The focus has left the field and its buttons. */
  leave: [];
  keydown: [event: KeyboardEvent];
  mousedown: [];
  mouseup: [];
  insertText: [text: string];
}>();

const container = useTemplateRef<HTMLDivElement>("container");
const element = useTemplateRef<HTMLInputElement>("element");
const openButton = useTemplateRef<HTMLButtonElement>("openButton");
defineExpose({ container, element, openButton });

const hasFocus = shallowRef(false);
const isInteractive = computed(() => !disabled && !readOnly);

function handleFocusOut(event: FocusEvent) {
  if (!container.value?.contains(event.relatedTarget as Node | null)) {
    hasFocus.value = false;
    emit("leave");
  }
}

function handleKeyDown(event: KeyboardEvent) {
  if (isInteractive.value) {
    emit("keydown", event);
  }
}

function handleBeforeInput(event: Event) {
  event.preventDefault();
  emit("insertText", (event as InputEvent).data ?? "");
}

/** Virtual keyboards can change the field without a cancelable event. */
function restoreValue(event: Event) {
  (event.target as HTMLInputElement).value = value;
}
</script>

<template>
  <div
    ref="container"
    :class="style['rte-base-input-picker']"
    :data-focused="(isInteractive && (hasFocus || isActive)) || undefined"
    :data-is-error="isError || undefined"
    :data-is-disabled="disabled || undefined"
    :data-is-read-only="readOnly || undefined"
    :data-fixed-width="fixedWidth || undefined"
    :data-is-compact="isCompact || undefined"
    @focusin="hasFocus = true"
    @focusout="handleFocusOut"
    @mousedown.self.prevent="element?.focus()"
  >
    <input
      :id="id"
      ref="element"
      type="text"
      inputmode="numeric"
      autocomplete="off"
      :class="style['rte-base-input-picker-input']"
      :value="value"
      :placeholder="isInteractive && !value ? placeholder : undefined"
      :disabled="disabled"
      :readonly="readOnly"
      :aria-label="ariaLabel"
      :aria-labelledby="ariaLabelledby"
      :aria-describedby="ariaDescribedby"
      :aria-required="required || undefined"
      :aria-invalid="isError || undefined"
      v-bind="$attrs"
      @focus="emit('inputFocus')"
      @keydown="handleKeyDown"
      @mousedown="emit('mousedown')"
      @mouseup="emit('mouseup')"
      @beforeinput="handleBeforeInput"
      @input="restoreValue"
    />
    <IconButton
      v-if="showResetIcon && value && isInteractive"
      name="cancel"
      appearance="neutral"
      hierarchy="transparent"
      size="s"
      compact-spacing
      :class="style['rte-base-input-picker-reset']"
      aria-label="Réinitialiser la valeur"
      @click="emit('reset')"
    />
    <button
      ref="openButton"
      type="button"
      :class="style['rte-base-input-picker-button']"
      :aria-label="openButtonLabel"
      aria-haspopup="dialog"
      :aria-expanded="isOpen"
      :disabled="!isInteractive"
      @click="emit('open')"
    >
      <Icon
        :name="icon"
        :class="style['rte-base-input-picker-icon']"
        :data-is-focused="(isInteractive && (hasFocus || isActive)) || undefined"
        :data-is-error="isError || undefined"
        :data-is-disabled="disabled || undefined"
      />
    </button>
  </div>
</template>

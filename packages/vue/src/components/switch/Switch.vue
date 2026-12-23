<script setup lang="ts">
import {
  SWITCH_MISSING_ACCESSIBLE_NAME_ERROR,
  switchHeight,
  switchWidth,
} from "@design-system-rte/core/components/switch/switch.constants";
import type { SwitchProps as CoreSwitchProps } from "@design-system-rte/core/components/switch/switch.interface";
import { logError } from "@design-system-rte/core/utils/log-handlers";
import { computed, nextTick, useId, useTemplateRef, watchEffect } from "vue";

import { useContainerAttrs } from "../../composables/useContainerAttrs";
import Icon from "../icon/Icon.vue";

import style from "./Switch.module.scss";

interface SwitchProps extends Omit<CoreSwitchProps, "checked"> {
  id?: string;
  disabled?: boolean;
  readOnly?: boolean;
  ariaLabel?: string;
  ariaLabelledby?: string;
}

defineOptions({ inheritAttrs: false });

const {
  id,
  label,
  appearance = "brand",
  showIcon = true,
  disabled,
  readOnly,
  defaultChecked,
  ariaLabel,
  ariaLabelledby,
} = defineProps<SwitchProps>();

// The undefined default tells "not provided" from "unchecked".
const checked = defineModel<boolean | undefined>("checked", { default: undefined });
const isChecked = computed(() => checked.value ?? defaultChecked);

const { containerAttrs, inputAttrs } = useContainerAttrs();

const inputRef = useTemplateRef<HTMLInputElement>("input");
const generatedId = `switch-${useId()}`;
const inputId = computed(() => id ?? generatedId);

const hasAccessibleName = computed(() => !!label || !!ariaLabel || !!ariaLabelledby);
watchEffect(() => {
  if (!hasAccessibleName.value) {
    logError("Switch", SWITCH_MISSING_ACCESSIBLE_NAME_ERROR);
  }
});

async function handleChange(event: Event) {
  const input = event.target as HTMLInputElement;
  // The native readonly attribute has no effect on a checkbox.
  if (!readOnly) {
    checked.value = input.checked;
    await nextTick();
  }
  // The browser has already toggled the input: realign it if the change was not accepted.
  input.checked = isChecked.value;
}

function handleContainerClick(event: MouseEvent) {
  if (readOnly || disabled) {
    event.preventDefault();
    return;
  }

  const target = event.target as HTMLElement;
  if (target.tagName !== "INPUT" && target.tagName !== "LABEL") {
    inputRef.value?.click();
  }
}
</script>

<template>
  <div
    v-if="hasAccessibleName"
    v-bind="containerAttrs"
    :class="style['switch-container']"
    :data-appearance="appearance"
    :data-disabled="disabled"
    :data-read-only="readOnly"
    :data-checked="isChecked"
    @click="handleContainerClick"
  >
    <input
      :id="inputId"
      ref="input"
      type="checkbox"
      role="switch"
      :class="style.switch"
      :checked="isChecked"
      :disabled="disabled"
      :readonly="readOnly"
      :style="{ minHeight: `${switchHeight}px`, minWidth: `${switchWidth}px` }"
      :aria-label="ariaLabel"
      :aria-labelledby="ariaLabelledby"
      :aria-readonly="readOnly"
      v-bind="inputAttrs"
      @change="handleChange"
    />
    <div :class="style['switch-icon-check']" :data-checked="isChecked">
      <Icon v-if="showIcon" :name="isChecked ? 'check' : 'close'" :size="16" />
    </div>
    <label v-if="label" :for="inputId" :class="style['switch-label']">{{ label }}</label>
  </div>
</template>

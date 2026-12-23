<script setup lang="ts">
import { IconSize } from "@design-system-rte/core/components/icon/icon.constants";
import { COMPLETION_STATES } from "@design-system-rte/core/components/stepper/stepper.constants";
import type { StepperItemProps as CoreStepperItemProps } from "@design-system-rte/core/components/stepper/stepper.interface";
import { isStepClickable } from "@design-system-rte/core/components/stepper/stepper.utils";
import { computed } from "vue";

import Icon from "../../icon/Icon.vue";

import style from "./StepperItem.module.scss";

interface StepperItemProps extends Omit<CoreStepperItemProps, "id"> {
  totalSteps: number;
}

const {
  number,
  name,
  completionState = "unvisited",
  orientation = "horizontal",
  clickableCompleteStep,
  onClick,
  isActive,
  totalSteps,
} = defineProps<StepperItemProps>();

const isClickable = computed(() => !!onClick && isStepClickable({ completionState, clickableCompleteStep }));

function handleClick() {
  if (isClickable.value && !isActive) {
    onClick?.();
  }
}
</script>

<template>
  <li
    :class="style.stepperItem"
    :data-completion-state="completionState"
    :data-orientation="orientation"
    :data-clickable="isClickable"
    :data-active="isActive"
  >
    <button
      :class="style.stepButton"
      type="button"
      :aria-current="isActive ? 'step' : undefined"
      :disabled="!isClickable && !isActive"
      :tabindex="isActive ? 0 : -1"
      @click="handleClick"
    >
      <span :class="style['sr-only']">{{ `Étape ${number} sur ${totalSteps}, ` }}</span>
      <div v-if="completionState === 'complete' && !isActive" :class="style.stepCompleteIndicator">
        <Icon name="check" :size="IconSize.m" />
      </div>
      <div v-else :class="style.stepNumber" :data-completion-state="completionState" aria-hidden="true">
        <span>{{ number }}</span>
      </div>
      <span :class="style.stepName">{{ name }}</span>
      <span v-if="COMPLETION_STATES[completionState]" :class="style['sr-only']">
        {{ `, ${COMPLETION_STATES[completionState]}` }}
      </span>
    </button>
    <slot />
  </li>
</template>

<script setup lang="ts">
import { STEPPER_DEFAULT_NAV_ARIA_LABEL } from "@design-system-rte/core/components/stepper/stepper.constants";
import type { StepperProps as CoreStepperProps } from "@design-system-rte/core/components/stepper/stepper.interface";
import {
  focusNextNotStepElement,
  focusNextStepElement,
  focusPreviousNotStepElement,
  focusPreviousStepElement,
} from "@design-system-rte/core/components/stepper/stepper.utils";
import {
  ARROW_DOWN_KEY,
  ARROW_LEFT_KEY,
  ARROW_RIGHT_KEY,
  ARROW_UP_KEY,
  TAB_KEY,
} from "@design-system-rte/core/constants/keyboard/keyboard.constants";
import { computed, useTemplateRef, watchEffect } from "vue";

import style from "./Stepper.module.scss";
import stepperItemStyle from "./stepperItem/StepperItem.module.scss";
import StepperItem from "./stepperItem/StepperItem.vue";
import StepperSeparator from "./stepperItem/stepperseparator/StepperSeparator.vue";

interface StepperProps extends CoreStepperProps {
  activeStepId: string | null;
}

const { steps, orientation = "horizontal", activeStepId } = defineProps<StepperProps>();

const stepper = useTemplateRef<HTMLElement>("stepper");

const hasValidStepCount = computed(() => steps.length >= 2 && steps.length <= 7);
watchEffect(() => {
  if (!hasValidStepCount.value) {
    console.warn("Stepper component requires between 2 and 7 steps to function properly.");
  }
});

function handleKeyDown(event: KeyboardEvent) {
  if (event.key === TAB_KEY) {
    leaveStepper(event);
  } else if ([ARROW_LEFT_KEY, ARROW_RIGHT_KEY, ARROW_UP_KEY, ARROW_DOWN_KEY].includes(event.key)) {
    moveBetweenSteps(event);
  }
}

function leaveStepper(event: KeyboardEvent) {
  event.preventDefault();
  const focusElement = event.shiftKey ? focusPreviousNotStepElement : focusNextNotStepElement;
  focusElement(stepperItemStyle.stepButton, stepper.value!);
}

function moveBetweenSteps(event: KeyboardEvent) {
  event.preventDefault();
  event.stopPropagation();

  const stepButtons = Array.from(stepper.value!.querySelectorAll("button"));
  const focusedIndex = stepButtons.findIndex((button) => button === document.activeElement);
  const [previousKey, nextKey] =
    orientation === "horizontal" ? [ARROW_LEFT_KEY, ARROW_RIGHT_KEY] : [ARROW_UP_KEY, ARROW_DOWN_KEY];

  if (event.key === previousKey) {
    focusPreviousStepElement(focusedIndex, stepButtons);
  } else if (event.key === nextKey) {
    focusNextStepElement(focusedIndex, stepButtons);
  }
}
</script>

<template>
  <nav
    v-if="hasValidStepCount"
    ref="stepper"
    :aria-label="STEPPER_DEFAULT_NAV_ARIA_LABEL"
    style="width: 100%; height: 100%"
    @keydown="handleKeyDown"
  >
    <ol :class="style.stepper" :data-orientation="orientation">
      <StepperItem
        v-for="(step, index) in steps"
        :key="step.id"
        :number="index + 1"
        :name="step.name"
        :completion-state="step.completionState"
        :orientation="orientation"
        :on-click="step.onClick"
        :is-active="step.id === activeStepId"
        :clickable-complete-step="step.clickableCompleteStep"
        :total-steps="steps.length"
      >
        <StepperSeparator
          v-if="index < steps.length - 1"
          :is-complete="step.completionState === 'complete'"
          :orientation="orientation"
        />
      </StepperItem>
    </ol>
  </nav>
</template>

<script setup lang="ts">
import type { Direction } from "@design-system-rte/core/components/common/common-types";

import style from "./StepperSeparator.module.scss";

defineProps<{ isComplete: boolean; orientation?: Direction }>();
</script>

<template>
  <div :class="style.stepSeparatorContainer" aria-hidden="true" :data-orientation="orientation">
    <div :class="style.stepSeparator" :data-complete="isComplete" :data-orientation="orientation" />
  </div>
</template>

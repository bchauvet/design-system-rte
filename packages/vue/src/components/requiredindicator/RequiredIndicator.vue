<script setup lang="ts">
import { REQUIREMENT_INDICATOR_VALUE } from "@design-system-rte/core/components/required-indicator/required-indicator.constant";
import type { RequiredIndicatorProps } from "@design-system-rte/core/components/required-indicator/required-indicator.interface";

import Icon from "../icon/Icon.vue";

import style from "./RequiredIndicator.module.scss";

const { required, showLabelRequirement } = defineProps<RequiredIndicatorProps>();
</script>

<template>
  <span
    v-if="showLabelRequirement || required"
    :class="style['requirement-indicator']"
    :data-required="required"
    :data-show-label-requirement="showLabelRequirement"
    aria-hidden="true"
  >
    <template v-if="showLabelRequirement">
      {{ required ? REQUIREMENT_INDICATOR_VALUE.required : REQUIREMENT_INDICATOR_VALUE.optional }}
    </template>
    <Icon v-else name="asterisk" :size="8" />
  </span>
</template>

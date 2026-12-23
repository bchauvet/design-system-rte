<script setup lang="ts">
import RequiredIndicator from "../requiredindicator/RequiredIndicator.vue";

import style from "./Label.module.scss";

defineProps<{
  id?: string;
  label: string;
  htmlFor?: string;
  required?: boolean;
  showLabelRequirement?: boolean;
}>();
</script>

<template>
  <div :class="style['rte-label-container']" :data-show-label-requirement="showLabelRequirement">
    <label :id="id" :for="htmlFor" :class="style['rte-label']">{{ label }}</label>
    <RequiredIndicator :required="required" :show-label-requirement="showLabelRequirement" />
  </div>
</template>

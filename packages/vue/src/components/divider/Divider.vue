<script setup lang="ts">
import type { DividerProps } from "@design-system-rte/core/components/divider/divider.interface";

import style from "./Divider.module.scss";

const {
  orientation = "horizontal",
  thickness = "light",
  appearance = "neutral",
  endPoint = "round",
} = defineProps<DividerProps>();
</script>

<template>
  <hr
    v-if="orientation === 'horizontal'"
    :class="style.horizontal"
    :data-thickness="thickness"
    :data-appearance="appearance"
    :data-end-point="endPoint"
  />
  <div
    v-else
    role="separator"
    aria-orientation="vertical"
    :class="style.vertical"
    :data-thickness="thickness"
    :data-appearance="appearance"
    :data-end-point="endPoint"
  />
</template>

<script setup lang="ts">
import type { IconWrapperProps } from "@design-system-rte/core/components/icon/icon.interface";
import { computed, watch } from "vue";

import { getGlyph, loadGlyph } from "./icon-loader";
import { isValidIconName } from "./IconMap";

interface IconProps extends IconWrapperProps {
  appearance?: "outlined" | "filled";
}

const { name, size = 20, color, appearance } = defineProps<IconProps>();

const isValid = computed(() => isValidIconName(name));
const glyph = computed(() => getGlyph(name, appearance));

watch(
  [() => name, () => appearance],
  () => {
    if (isValid.value) {
      loadGlyph(name, appearance);
    } else {
      console.warn(`Icon: Invalid icon name "${name}". Please use a valid icon key.`);
    }
  },
  { immediate: true },
);
</script>

<template>
  <!-- The markup comes from the SVG files of the core package, never from the props. -->
  <!-- eslint-disable vue/no-v-html -->
  <svg
    v-if="isValid"
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    aria-hidden="true"
    :width="size"
    :height="size"
    :viewBox="glyph.viewBox"
    :style="{ color }"
    v-html="glyph.content"
  />
</template>

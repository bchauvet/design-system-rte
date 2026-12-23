<script setup lang="ts">
import type { Mode, Theme, ThemeMode } from "@design-system-rte/core/common/common-types";
import { ref, watch } from "vue";

import styles from "./ThemeSelector.module.scss";

// Native select until the Select component is available in this package.
const themes: { id: ThemeMode; label: string }[] = [
  { id: "bleu_iceberg-light", label: "Bleu Iceberg - Light" },
  { id: "bleu_iceberg-dark", label: "Bleu Iceberg - Dark" },
  { id: "violet-light", label: "Violet - Light" },
  { id: "violet-dark", label: "Violet - Dark" },
  { id: "vert_foret-light", label: "Vert Forêt - Light" },
  { id: "vert_foret-dark", label: "Vert Forêt - Dark" },
];

const currentThemeMode = ref<ThemeMode>("bleu_iceberg-light");

watch(
  currentThemeMode,
  (themeMode) => {
    const [theme, mode] = themeMode.split("-") as [Theme, Mode];
    document.documentElement.setAttribute("data-theme", theme);
    document.documentElement.setAttribute("data-mode", mode);
  },
  { immediate: true },
);
</script>

<template>
  <div :class="styles['theme-selector']">
    <label :class="styles['theme-selector__field']">
      Sélecteur de thème et mode
      <select v-model="currentThemeMode">
        <option v-for="{ id, label } in themes" :key="id" :value="id">{{ label }}</option>
      </select>
    </label>
  </div>
</template>

<script setup lang="ts">
import {
  BUTTON_FIGMA_GRID_HIERARCHIES,
  BUTTON_FIGMA_GRID_SIZE,
  BUTTON_FIGMA_MAIN_GRID_SECTIONS,
  BUTTON_FIGMA_REVERSED_ROWS,
  buttonFigmaSectionSupportsHierarchy,
} from "@design-system-rte/core/components/button/stories/button-figma-variant-grid.constants";

import IconButton from "../IconButton.vue";

import "@design-system-rte/core/components/button/stories/button-figma-variant-grid.scss";

const GRID_ICON_NAME = "settings";

function capitalize(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1);
}
</script>

<template>
  <div class="button-figma-variant-grid">
    <section class="button-figma-variant-grid__size-block">
      <table class="button-figma-variant-grid__table">
        <thead>
          <tr>
            <th scope="col" />
            <th
              v-for="section in BUTTON_FIGMA_MAIN_GRID_SECTIONS"
              :key="section.key"
              class="button-figma-variant-grid__section-title"
              scope="col"
            >
              {{ section.title }}
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="hierarchy in BUTTON_FIGMA_GRID_HIERARCHIES" :key="hierarchy">
            <th class="button-figma-variant-grid__row-label" scope="row">{{ capitalize(hierarchy) }}</th>
            <td
              v-for="section in BUTTON_FIGMA_MAIN_GRID_SECTIONS"
              :key="section.key"
              class="button-figma-variant-grid__cell"
            >
              <IconButton
                v-if="buttonFigmaSectionSupportsHierarchy(section, hierarchy)"
                :size="BUTTON_FIGMA_GRID_SIZE"
                :appearance="section.appearance"
                :hierarchy="hierarchy"
                :is-critical="section.isCritical"
                :name="GRID_ICON_NAME"
                icon-appearance="outlined"
                :aria-label="`${section.title} ${capitalize(hierarchy)}`"
              />
            </td>
          </tr>
        </tbody>
      </table>
    </section>

    <section class="button-figma-variant-grid__size-block button-figma-variant-grid__reversed">
      <h2 class="button-figma-variant-grid__size-title">Reverse</h2>
      <table class="button-figma-variant-grid__table">
        <tbody>
          <tr v-for="row in BUTTON_FIGMA_REVERSED_ROWS" :key="row.rowLabel">
            <th class="button-figma-variant-grid__row-label" scope="row">{{ row.rowLabel }}</th>
            <td class="button-figma-variant-grid__cell">
              <IconButton
                :size="row.size"
                :appearance="row.appearance"
                :hierarchy="row.hierarchy"
                :is-critical="row.isCritical"
                is-reversed
                :name="GRID_ICON_NAME"
                icon-appearance="outlined"
                :aria-label="row.rowLabel"
              />
            </td>
          </tr>
        </tbody>
      </table>
    </section>
  </div>
</template>

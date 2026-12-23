<script setup lang="ts">
import type { GridProps } from "@design-system-rte/core/components/grid/grid.interface";

import "@design-system-rte/core/components/grid/grid.scss";

const { gridType = "fluid" } = defineProps<GridProps>();
</script>

<template>
  <div class="rte-grid" :data-gridtype="gridType">
    <slot />
  </div>
</template>

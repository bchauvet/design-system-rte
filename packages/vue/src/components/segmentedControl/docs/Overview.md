```vue
<script setup lang="ts">
import { SegmentedControl } from "@design-system-rte/vue";
import { ref } from "vue";

const view = ref("day");
</script>

<template>
  <SegmentedControl
    v-model:selected-segment="view"
    aria-label="Période"
    :options="[
      { id: 'day', labelText: 'Jour' },
      { id: 'week', labelText: 'Semaine' },
    ]"
  />
</template>
```

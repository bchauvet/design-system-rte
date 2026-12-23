```vue
<script setup lang="ts">
import { Select } from "@design-system-rte/vue";
import { ref } from "vue";

const source = ref("");
</script>

<template>
  <Select
    v-model:value="source"
    label="Filière"
    placeholder="Choisir une filière"
    :options="[
      { value: 'wind', label: 'Éolien' },
      { value: 'solar', label: 'Solaire' },
    ]"
  />
</template>
```

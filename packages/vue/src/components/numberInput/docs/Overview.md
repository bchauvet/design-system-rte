```vue
<script setup lang="ts">
import { NumberInput } from "@design-system-rte/vue";
import { ref } from "vue";

const power = ref<number | null>(50);
</script>

<template>
  <NumberInput v-model:value="power" label="Puissance" unit="kW" :max="100" />
</template>
```

```vue
<script setup lang="ts">
import { DateRangePicker } from "@design-system-rte/vue";
import { ref } from "vue";

const period = ref<[Date | null, Date | null] | null>(null);
</script>

<template>
  <DateRangePicker v-model:value="period" label="Période" />
</template>
```

```vue
<script setup lang="ts">
import { DatePicker } from "@design-system-rte/vue";
import { ref } from "vue";

const date = ref<Date | null>(null);
</script>

<template>
  <DatePicker v-model:value="date" label="Date" />
</template>
```

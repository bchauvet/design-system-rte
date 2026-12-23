```vue
<script setup lang="ts">
import { TimePicker } from "@design-system-rte/vue";
import { ref } from "vue";

const time = ref({ hh: "", mm: "", ss: "" });
</script>

<template>
  <TimePicker v-model:value="time" label="Heure" />
</template>
```

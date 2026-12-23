```vue
<script setup lang="ts">
import { CheckboxGroup } from "@design-system-rte/vue";
import { ref } from "vue";

const checkedItems = ref<string[]>([]);
</script>

<template>
  <CheckboxGroup v-model="checkedItems" :items="['Option 1', 'Option 2']" group-title="Options" show-group-title />
</template>
```

```vue
<script setup lang="ts">
import { DynamicTab } from "@design-system-rte/vue";
import { ref } from "vue";

const options = ref([
  { id: "tab1", title: "Vue 1" },
  { id: "tab2", title: "Vue 2" },
]);
const selectedTabId = ref("tab1");
</script>

<template>
  <div style="width: 800px">
    <DynamicTab
      v-model:options="options"
      v-model:selected-tab-id="selectedTabId"
      :new-tab-config="{ id: 'new-tab', title: 'Nouvelle vue' }"
    />
  </div>
</template>
```

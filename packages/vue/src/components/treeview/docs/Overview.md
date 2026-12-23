```vue
<script setup lang="ts">
import { Treeview } from "@design-system-rte/vue";
import { ref } from "vue";

const selectedId = ref<string>();
</script>

<template>
  <Treeview
    v-model:selected-id="selectedId"
    aria-label="Documents"
    :items="[
      {
        id: 'documents',
        labelText: 'Documents',
        icon: 'folder',
        isOpen: true,
        items: [{ id: 'report', labelText: 'Rapport' }],
      },
    ]"
  />
</template>
```

```vue
<script setup lang="ts">
import { IconButtonGroup } from "@design-system-rte/vue";
import { ref } from "vue";

const alignment = ref<string | null>("left");
</script>

<template>
  <IconButtonGroup
    v-model:selected-id="alignment"
    selection-mode="single"
    aria-label="Alignement"
    :icon-buttons="[
      { id: 'left', name: 'format-align-left', label: 'À gauche' },
      { id: 'center', name: 'format-align-center', label: 'Au centre' },
    ]"
  />
</template>
```

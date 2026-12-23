```vue
<script setup lang="ts">
import { Button, Dropdown, DropdownItem } from "@design-system-rte/vue";
import { ref } from "vue";

const isOpen = ref(false);
</script>

<template>
  <Dropdown v-model:is-open="isOpen">
    <template #trigger><Button label="Menu" @click="isOpen = true" /></template>
    <DropdownItem label="Modifier" left-icon="edit" @click="edit" />
    <DropdownItem label="Archiver" left-icon="archive" @click="archive" />
  </Dropdown>
</template>
```

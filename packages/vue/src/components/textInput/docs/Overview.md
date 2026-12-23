```vue
<script setup lang="ts">
import { TextInput } from "@design-system-rte/vue";
import { ref } from "vue";

const name = ref("");
</script>

<template>
  <TextInput v-model:value="name" label="Nom" />
</template>
```

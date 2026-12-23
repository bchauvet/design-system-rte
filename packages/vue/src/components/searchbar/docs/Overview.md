```vue
<script setup lang="ts">
import { Searchbar } from "@design-system-rte/vue";
import { ref } from "vue";

const query = ref("");

function search(value: string) {
  console.log(value);
}
</script>

<template>
  <Searchbar v-model:value="query" @search="search" />
</template>
```

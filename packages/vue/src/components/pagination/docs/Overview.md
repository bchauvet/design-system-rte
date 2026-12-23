```vue
<script setup lang="ts">
import { Pagination } from "@design-system-rte/vue";
import { ref } from "vue";

const activePage = ref(1);
</script>

<template>
  <Pagination v-model:active-page="activePage" :total-pages="10" />
</template>
```

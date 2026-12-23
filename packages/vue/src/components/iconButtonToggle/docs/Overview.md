```vue
<script setup lang="ts">
import { IconButtonToggle } from "@design-system-rte/vue";
import { ref } from "vue";

const isFavorite = ref(false);
</script>

<template>
  <IconButtonToggle v-model:selected="isFavorite" name="star" aria-label="Favori" />
</template>
```

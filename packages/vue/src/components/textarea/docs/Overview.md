```vue
<script setup lang="ts">
import { Textarea } from "@design-system-rte/vue";
import { ref } from "vue";

const comment = ref("");
</script>

<template>
  <Textarea v-model:value="comment" label="Commentaire" />
</template>
```

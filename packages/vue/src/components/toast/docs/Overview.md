```vue
<script setup lang="ts">
import { Button, Toast, ToastQueueProvider } from "@design-system-rte/vue";
import { ref } from "vue";

const isOpen = ref(false);
</script>

<template>
  <ToastQueueProvider>
    <Button label="Enregistrer" @click="isOpen = true" />
    <Toast v-model:is-open="isOpen" message="Document enregistré" type="success" auto-dismiss />
  </ToastQueueProvider>
</template>
```

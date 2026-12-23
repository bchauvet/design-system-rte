```vue
<script setup lang="ts">
import { Button, Modal } from "@design-system-rte/vue";
import { ref } from "vue";

const isOpen = ref(false);
</script>

<template>
  <Button label="Supprimer" @click="isOpen = true" />
  <Modal v-model:is-open="isOpen" title="Supprimer le document" description="Cette action est définitive.">
    <template #secondaryButton>
      <Button label="Annuler" appearance="neutral" hierarchy="transparent" @click="isOpen = false" />
    </template>
    <template #primaryButton>
      <Button label="Supprimer" is-critical @click="isOpen = false" />
    </template>
  </Modal>
</template>
```

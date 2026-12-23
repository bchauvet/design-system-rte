```vue
<script setup lang="ts">
import { Button, Drawer } from "@design-system-rte/vue";
import { ref } from "vue";

const isOpen = ref(false);
</script>

<template>
  <Button label="Ouvrir" @click="isOpen = true" />
  <Drawer id="settings" v-model:is-open="isOpen" title="Paramètres" primary-button-label="Valider" width="400px">
    <template #content>Contenu du drawer</template>
  </Drawer>
</template>
```

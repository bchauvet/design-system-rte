```vue
<script setup lang="ts">
import { SplitButton } from "@design-system-rte/vue";
</script>

<template>
  <SplitButton
    label="Enregistrer"
    aria-label-right="Autres options d'enregistrement"
    :options="[
      { id: 'draft', label: 'Enregistrer le brouillon', onClick: saveDraft },
      { id: 'template', label: 'Enregistrer comme modèle', onClick: saveTemplate },
    ]"
    @click="save"
  />
</template>
```

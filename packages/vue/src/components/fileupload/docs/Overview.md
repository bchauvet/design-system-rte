```vue
<script setup lang="ts">
import { FileUpload } from "@design-system-rte/vue";
function handleChange(files: File[]) {
  // ...
}
</script>

<template>
  <FileUpload label="Documents" button-label="Sélectionner un fichier" accept=".pdf" @change="handleChange" />
</template>
```

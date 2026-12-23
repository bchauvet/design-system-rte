### Envoi des fichiers

```vue-html
<FileUpload label="Documents" button-label="Ajouter" multiple :on-upload="upload" />
```

### Validation

```vue
<script setup lang="ts">
import { FileUpload } from "@design-system-rte/vue";
import { ref } from "vue";

const errors = ref<string[]>([]);

function validate(files: File[]) {
  errors.value = files.map((file) => (file.size > 1_000_000 ? "Ce fichier dépasse 1 Mo." : ""));
}
</script>

<template>
  <FileUpload label="Documents" button-label="Ajouter" multiple :error-files-map="errors" @change="validate" />
</template>
```

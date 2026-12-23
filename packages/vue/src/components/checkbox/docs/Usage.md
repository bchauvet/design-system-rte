### État lié

```vue
<script setup lang="ts">
import { Checkbox } from "@design-system-rte/vue";
import { ref } from "vue";

const isChecked = ref(false);
</script>

<template>
  <Checkbox v-model:checked="isChecked" label-text="Label" description-text="Description" />
</template>
```

### État indéterminé

```vue-html
<Checkbox label-text="Tout sélectionner" indeterminate />
```

### Erreur

```vue-html
<Checkbox label-text="Label" is-error error-text="Message d'erreur" />
```

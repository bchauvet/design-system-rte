### État lié

```vue
<script setup lang="ts">
import { Switch } from "@design-system-rte/vue";
import { ref } from "vue";

const isEnabled = ref(false);
</script>

<template>
  <Switch v-model:checked="isEnabled" label="Label" />
</template>
```

### Apparence

```vue-html
<Switch label="Brand" appearance="brand" />
<Switch label="Neutral" appearance="neutral" />
```

### Sans icône

```vue-html
<Switch label="Sans icône" :show-icon="false" />
```

### États désactivé et en lecture seule

```vue-html
<Switch label="Désactivé" disabled />
<Switch label="Lecture seule" read-only />
```

### Un seul accordion ouvert

```vue
<script setup lang="ts">
import { Accordion } from "@design-system-rte/vue";
import { ref } from "vue";

const openSection = ref<string>();
</script>

<template>
  <Accordion
    v-for="section in ['Production', 'Consommation']"
    :key="section"
    :title="section"
    :is-open="openSection === section"
    @update:is-open="(isOpen) => (openSection = isOpen ? section : undefined)"
  >
    ...
  </Accordion>
</template>
```

### Aspect

```vue-html
<Accordion title="Paramètres" icon="settings" alignment="left" appearance="neutral" size="l" is-compact />
```

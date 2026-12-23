```vue
<script setup lang="ts">
import { Breadcrumbs } from "@design-system-rte/vue";
</script>

<template>
  <Breadcrumbs
    :items="[
      { label: 'Accueil', link: '/' },
      { label: 'Réseau', link: '/reseau' },
      { label: 'Lignes', link: '/reseau/lignes' },
    ]"
  />
</template>
```

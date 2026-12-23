```vue
<script setup lang="ts">
import { Header } from "@design-system-rte/vue";
</script>

<template>
  <Header
    application-name="Mon application"
    logo-src="/logo.svg"
    :navigation-items="[
      { label: 'Accueil', href: '/', active: true },
      { label: 'Documentation', href: '/documentation' },
    ]"
    :avatar-props="{ layout: 'initials', initials: 'JD' }"
  />
</template>
```

```vue
<script setup lang="ts">
import { SideNav } from "@design-system-rte/vue";
import { ref } from "vue";

const isCollapsed = ref(false);
const activeItem = ref("home");
</script>

<template>
  <SideNav
    v-model:is-collapsed="isCollapsed"
    v-model:active-item="activeItem"
    collapsible
    :header-config="{ identifier: 'MA', title: 'Mon application', version: 'V1.0.0', link: '/' }"
    :items="[
      { id: 'home', label: 'Accueil', icon: 'home', href: '/' },
      { id: 'settings', label: 'Paramètres', icon: 'settings', href: '/parametres' },
    ]"
  >
    Contenu de la page
  </SideNav>
</template>
```

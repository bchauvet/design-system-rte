```vue
<script setup lang="ts">
import { Tab } from "@design-system-rte/vue";
import { ref } from "vue";

const selectedTabId = ref("production");
</script>

<template>
  <Tab
    v-model:selected-tab-id="selectedTabId"
    aria-label="Données"
    :options="[
      { id: 'production', label: 'Production', panelId: 'panel-production' },
      { id: 'consumption', label: 'Consommation', panelId: 'panel-consumption' },
    ]"
  />
  <div v-show="selectedTabId === 'production'" id="panel-production" role="tabpanel" aria-labelledby="production">
    ...
  </div>
  <div v-show="selectedTabId === 'consumption'" id="panel-consumption" role="tabpanel" aria-labelledby="consumption">
    ...
  </div>
</template>
```

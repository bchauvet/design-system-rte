```vue
<script setup lang="ts">
import { RadioButtonGroup } from "@design-system-rte/vue";
import { ref } from "vue";

const delivery = ref("standard");
const items = [
  { labelText: "Standard", value: "standard" },
  { labelText: "Express", value: "express" },
];
</script>

<template>
  <RadioButtonGroup
    v-model:selected-value="delivery"
    group-name="delivery"
    :items="items"
    group-title-text="Livraison"
  />
</template>
```

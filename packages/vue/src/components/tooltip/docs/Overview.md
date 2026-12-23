```vue
<script setup lang="ts">
import { Button, Tooltip } from "@design-system-rte/vue";
</script>

<template>
  <Tooltip label="Enregistrer le document" :should-focus-trigger="false">
    <Button label="Enregistrer" />
  </Tooltip>
</template>
```

```vue
<script setup lang="ts">
import { Stepper } from "@design-system-rte/vue";
import type { Step } from "@design-system-rte/core/components/stepper/stepper.interface";

const steps: Step[] = [
  { id: "1", name: "Étape 1", completionState: "complete" },
  { id: "2", name: "Étape 2", completionState: "incomplete" },
  { id: "3", name: "Étape 3", completionState: "unvisited" },
];
</script>

<template>
  <div style="width: 300px">
    <Stepper :steps="steps" active-step-id="2" />
  </div>
</template>
```

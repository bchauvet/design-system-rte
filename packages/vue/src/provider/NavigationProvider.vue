<script setup lang="ts">
import { computed, provide } from "vue";

import { NAVIGATION_LINK_COMPONENT, type LinkComponent } from "./navigation";

const { linkComponent = "a" } = defineProps<{
  /** Link component of the router, such as RouterLink. It receives the address in its `to` prop. */
  linkComponent?: LinkComponent;
}>();

provide(
  NAVIGATION_LINK_COMPONENT,
  computed(() => linkComponent),
);
</script>

<template>
  <slot />
</template>

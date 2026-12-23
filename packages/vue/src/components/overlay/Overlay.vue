<script setup lang="ts">
import { OVERLAY_ROOT_ID } from "@design-system-rte/core/constants/dom/dom.constants";
import { hideBelowElements, restoreBelowElements } from "@design-system-rte/core/utils/overlay.utils";
import { onBeforeUnmount, onMounted } from "vue";

const { hasBackdrop } = defineProps<{
  /** Makes the rest of the page inert while the overlay is rendered. */
  hasBackdrop?: boolean;
}>();

const overlayRoot = typeof document === "undefined" ? undefined : getOrCreateOverlayRoot();

function getOrCreateOverlayRoot(): HTMLElement {
  const existingRoot = document.getElementById(OVERLAY_ROOT_ID);
  if (existingRoot?.parentElement === document.body) {
    return existingRoot;
  }

  const root = existingRoot ?? document.createElement("div");
  root.id = OVERLAY_ROOT_ID;
  Object.assign(root.style, { position: "absolute", pointerEvents: "none", inset: "0" });
  root.tabIndex = -1;
  document.body.appendChild(root);
  return root;
}

onMounted(() => {
  if (hasBackdrop && overlayRoot) {
    hideBelowElements(overlayRoot);
  }
});
onBeforeUnmount(() => {
  if (hasBackdrop) {
    restoreBelowElements();
  }
});
</script>

<template>
  <Teleport v-if="overlayRoot" :to="overlayRoot"><slot /></Teleport>
</template>

import { ESCAPE_KEY } from "@design-system-rte/core/constants/keyboard/keyboard.constants";
import { watch } from "vue";

const openLayers: (() => void)[] = [];

function handleKeyDown(event: KeyboardEvent) {
  const closeTopLayer = openLayers[openLayers.length - 1];
  if (event.key === ESCAPE_KEY && closeTopLayer) {
    event.preventDefault();
    closeTopLayer();
  }
}

/** Calls onEscape while the layer is open. With several layers open, only the last one is called. */
export function useEscapeKey(onEscape: () => void, isOpen: () => boolean) {
  watch(
    isOpen,
    (isNowOpen, _, onCleanup) => {
      if (!isNowOpen) {
        return;
      }

      const closeLayer = () => onEscape();
      openLayers.push(closeLayer);
      if (openLayers.length === 1) {
        document.addEventListener("keydown", handleKeyDown);
      }

      onCleanup(() => {
        openLayers.splice(openLayers.indexOf(closeLayer), 1);
        if (openLayers.length === 0) {
          document.removeEventListener("keydown", handleKeyDown);
        }
      });
    },
    { immediate: true },
  );
}

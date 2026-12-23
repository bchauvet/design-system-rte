import { watch, type Ref } from "vue";

/**
 * Calls updatePosition when the floating element is rendered, then each time the page is scrolled
 * or resized. Also called when one of the given sources changes.
 */
export function useFloatingPosition(
  floatingElement: Readonly<Ref<HTMLElement | null>>,
  updatePosition: () => void,
  { sources = [], observesSize = false }: { sources?: (() => unknown)[]; observesSize?: boolean } = {},
) {
  watch(
    floatingElement,
    (element, _, onCleanup) => {
      if (!element) {
        return;
      }

      updatePosition();
      // Captured, to be told about the scroll of any ancestor.
      window.addEventListener("scroll", updatePosition, true);
      window.addEventListener("resize", updatePosition);
      const resizeObserver = observesSize ? new ResizeObserver(updatePosition) : undefined;
      resizeObserver?.observe(element);

      onCleanup(() => {
        window.removeEventListener("scroll", updatePosition, true);
        window.removeEventListener("resize", updatePosition);
        resizeObserver?.disconnect();
      });
    },
    { flush: "post", immediate: true },
  );

  watch(
    sources,
    () => {
      if (floatingElement.value) {
        updatePosition();
      }
    },
    { flush: "post" },
  );
}

/** An element opened from a dialog must be displayed above it. */
export function getOverlayLevel(triggerElement: Element | null): "low" | "high" {
  return triggerElement?.closest("[aria-modal='true'], [role='dialog']") ? "high" : "low";
}

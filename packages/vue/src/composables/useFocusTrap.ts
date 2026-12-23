import { FOCUSABLE_ELEMENTS_QUERY } from "@design-system-rte/core/constants/dom/dom.constants";
import { TAB_KEY } from "@design-system-rte/core/constants/keyboard/keyboard.constants";
import { watch, type Ref } from "vue";

/**
 * While active, moves the focus to the first focusable element of the container and keeps it inside.
 * Gives the focus back to the element that had it when the trap is released.
 */
export function useFocusTrap(container: Readonly<Ref<HTMLElement | null>>, isActive: () => boolean) {
  let previouslyFocused: Element | null = null;

  // Synchronous: the focused element must be read before anything is rendered.
  watch(
    isActive,
    (isNowActive) => {
      if (isNowActive) {
        previouslyFocused = document.activeElement;
      }
    },
    { flush: "sync", immediate: true },
  );

  watch(
    [container, isActive],
    ([element, isNowActive], _, onCleanup) => {
      if (!element || !isNowActive) {
        return;
      }

      getFocusableElements(element)[0]?.focus({ preventScroll: true });

      const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === TAB_KEY) {
          keepFocusInside(element, event);
        }
      };
      element.addEventListener("keydown", handleKeyDown);

      onCleanup(() => {
        element.removeEventListener("keydown", handleKeyDown);
        const elementToFocus = previouslyFocused;
        previouslyFocused = null;
        // The rest of the page may still be inert if the whole component is being unmounted.
        queueMicrotask(() => {
          if (elementToFocus instanceof HTMLElement) {
            elementToFocus.focus({ preventScroll: true });
          }
        });
      });
    },
    { flush: "post", immediate: true },
  );
}

function getFocusableElements(container: HTMLElement): HTMLElement[] {
  return Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_ELEMENTS_QUERY));
}

function keepFocusInside(container: HTMLElement, event: KeyboardEvent) {
  const focusableElements = getFocusableElements(container);
  const firstElement = focusableElements[0];
  const lastElement = focusableElements[focusableElements.length - 1];

  if (event.shiftKey && document.activeElement === firstElement) {
    event.preventDefault();
    lastElement?.focus();
  } else if (!event.shiftKey && document.activeElement === lastElement) {
    event.preventDefault();
    firstElement?.focus();
  }
}

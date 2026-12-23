import { ref, watch, type CSSProperties, type Ref } from "vue";

type IndicatorPosition = "bottom" | "center" | "left";

interface IndicatorBox {
  left: number;
  top?: number;
  width?: number;
  height?: number;
}

/**
 * Position of the mark that follows the selected element of a container, such as the line under the
 * selected tab. The mark stays where it is when the selected element is missing or disabled.
 */
export function useSelectedIndicator(
  container: Readonly<Ref<HTMLElement | null>>,
  selectedId: () => string | undefined,
  position: () => IndicatorPosition,
) {
  const indicator = ref<IndicatorBox>({ left: 0, width: 0 });

  function updateIndicator() {
    const element = findSelectedElement();
    if (container.value && element) {
      indicator.value = getIndicatorBox(container.value, element, position());
    }
  }

  function findSelectedElement(): HTMLElement | null {
    const id = selectedId();
    const element = id ? container.value?.querySelector<HTMLElement>(`#${CSS.escape(id)}`) : null;
    return element && element.dataset.disabled !== "true" ? element : null;
  }

  watch(
    [container, selectedId, position],
    ([containerElement], _, onCleanup) => {
      if (!containerElement) {
        return;
      }

      const resizeObserver = new ResizeObserver(updateIndicator);
      const observeSizes = () => {
        resizeObserver.disconnect();
        resizeObserver.observe(containerElement);
        const selectedElement = findSelectedElement();
        if (selectedElement) {
          resizeObserver.observe(selectedElement);
        }
      };
      const mutationObserver = new MutationObserver(() => {
        observeSizes();
        updateIndicator();
      });

      observeSizes();
      updateIndicator();
      mutationObserver.observe(containerElement, { childList: true, subtree: true });
      window.addEventListener("scroll", updateIndicator, true);

      onCleanup(() => {
        resizeObserver.disconnect();
        mutationObserver.disconnect();
        window.removeEventListener("scroll", updateIndicator, true);
      });
    },
    { flush: "post", immediate: true },
  );

  return { indicator, updateIndicator };
}

function getIndicatorBox(container: HTMLElement, element: HTMLElement, position: IndicatorPosition): IndicatorBox {
  const containerRect = container.getBoundingClientRect();
  const elementRect = element.getBoundingClientRect();
  const left = elementRect.left - containerRect.left + container.scrollLeft;
  const top = elementRect.top - containerRect.top;

  if (position === "bottom") {
    return { left, width: elementRect.width };
  }
  if (position === "left") {
    return { left: 0, top: top + container.scrollTop, width: 2, height: elementRect.height };
  }
  return { left, top, width: elementRect.width };
}

export function toIndicatorStyle({ left, top, width, height }: IndicatorBox): CSSProperties {
  return { left: toPixels(left), top: toPixels(top), width: toPixels(width), height: toPixels(height) };
}

function toPixels(value: number | undefined): string | undefined {
  return value === undefined ? undefined : `${value}px`;
}

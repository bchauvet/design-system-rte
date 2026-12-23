import { HEADER_DESKTOP_BREAKPOINT_PX } from "@design-system-rte/core/components/header/header.constants";
import {
  resolveScrollDirection,
  type ScrollDirectionState,
} from "@design-system-rte/core/components/header/header.utils";
import { onScopeDispose, ref, watch } from "vue";

const SCROLL_THRESHOLD = 2;

export function useIsMobile() {
  const isNarrow = () => typeof window !== "undefined" && window.innerWidth < HEADER_DESKTOP_BREAKPOINT_PX;
  const isMobile = ref(isNarrow());
  if (typeof window !== "undefined") {
    const update = () => {
      isMobile.value = isNarrow();
    };
    window.addEventListener("resize", update);
    onScopeDispose(() => window.removeEventListener("resize", update));
  }
  return isMobile;
}

/** While enabled, hides the header when the page is scrolled down and shows it again on the way up. */
export function useVisibleOnScrollUp(isEnabled: () => boolean) {
  const isVisible = ref(true);

  watch(
    isEnabled,
    (isNowEnabled, _, onCleanup) => {
      isVisible.value = true;
      if (!isNowEnabled) {
        return;
      }

      let scrollState: ScrollDirectionState = { lastScrollY: window.scrollY, lastDirection: "up" };
      const handleScroll = () => {
        scrollState = resolveScrollDirection(scrollState, window.scrollY, SCROLL_THRESHOLD);
        isVisible.value = window.scrollY <= 0 || scrollState.lastDirection === "up";
      };
      window.addEventListener("scroll", handleScroll, { passive: true });
      onCleanup(() => window.removeEventListener("scroll", handleScroll));
    },
    { immediate: true },
  );

  return isVisible;
}

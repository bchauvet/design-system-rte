import { watch } from "vue";

let freezeCount = 0;
let previousOverflow = "";

/** Prevents the page from scrolling while at least one overlay asks for it. */
export function useFreezeScroll(isFrozen: () => boolean) {
  watch(
    isFrozen,
    (isNowFrozen, _, onCleanup) => {
      if (!isNowFrozen) {
        return;
      }

      freezeCount++;
      if (freezeCount === 1) {
        previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
      }

      onCleanup(() => {
        freezeCount--;
        if (freezeCount === 0) {
          document.body.style.overflow = previousOverflow;
        }
      });
    },
    { immediate: true },
  );
}

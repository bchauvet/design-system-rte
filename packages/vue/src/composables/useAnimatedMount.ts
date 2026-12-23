import { onScopeDispose, ref, watch, type Ref } from "vue";

/**
 * Keeps an element rendered during its closing animation.
 * `isAnimating` becomes true two frames after the element is rendered, so that the CSS transition
 * starts from the closed state.
 */
export function useAnimatedMount(
  isShown: () => boolean,
  animationDuration: number,
): { shouldRender: Ref<boolean>; isAnimating: Ref<boolean> } {
  const shouldRender = ref(isShown());
  const isAnimating = ref(isShown());
  let timeoutId: ReturnType<typeof setTimeout> | undefined;

  watch(isShown, (isNowShown) => {
    clearTimeout(timeoutId);

    if (isNowShown) {
      shouldRender.value = true;
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          isAnimating.value = isShown();
        }),
      );
    } else {
      isAnimating.value = false;
      timeoutId = setTimeout(() => {
        shouldRender.value = false;
      }, animationDuration);
    }
  });

  onScopeDispose(() => clearTimeout(timeoutId));

  return { shouldRender, isAnimating };
}

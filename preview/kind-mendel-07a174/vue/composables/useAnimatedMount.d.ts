import { Ref } from 'vue';
/**
 * Keeps an element rendered during its closing animation.
 * `isAnimating` becomes true two frames after the element is rendered, so that the CSS transition
 * starts from the closed state.
 */
export declare function useAnimatedMount(isShown: () => boolean, animationDuration: number): {
    shouldRender: Ref<boolean>;
    isAnimating: Ref<boolean>;
};

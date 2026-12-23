import { Ref } from 'vue';
/**
 * While active, moves the focus to the first focusable element of the container and keeps it inside.
 * Gives the focus back to the element that had it when the trap is released.
 */
export declare function useFocusTrap(container: Readonly<Ref<HTMLElement | null>>, isActive: () => boolean): void;

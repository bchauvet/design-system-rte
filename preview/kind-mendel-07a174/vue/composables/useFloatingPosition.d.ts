import { Ref } from 'vue';
/**
 * Calls updatePosition when the floating element is rendered, then each time the page is scrolled
 * or resized. Also called when one of the given sources changes.
 */
export declare function useFloatingPosition(floatingElement: Readonly<Ref<HTMLElement | null>>, updatePosition: () => void, { sources, observesSize }?: {
    sources?: (() => unknown)[];
    observesSize?: boolean;
}): void;
/** An element opened from a dialog must be displayed above it. */
export declare function getOverlayLevel(triggerElement: Element | null): "low" | "high";

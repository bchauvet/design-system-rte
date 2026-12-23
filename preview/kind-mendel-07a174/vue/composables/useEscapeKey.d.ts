/** Calls onEscape while the layer is open. With several layers open, only the last one is called. */
export declare function useEscapeKey(onEscape: () => void, isOpen: () => boolean): void;

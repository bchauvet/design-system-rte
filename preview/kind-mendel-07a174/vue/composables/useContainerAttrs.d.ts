/**
 * For components whose root is a container around a native input:
 * class, style and title go to the container, everything else goes to the input.
 */
export declare function useContainerAttrs(): {
    containerAttrs: import('vue').ComputedRef<Record<string, unknown>>;
    inputAttrs: import('vue').ComputedRef<Record<string, unknown>>;
};

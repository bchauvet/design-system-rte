type __VLS_Props = {
    id: string;
    value: string;
    icon: string;
    isOpen: boolean;
    openButtonLabel: string;
    /** Keeps the focused style while the focus is in the menu. */
    isActive?: boolean;
    isError?: boolean;
    disabled?: boolean;
    readOnly?: boolean;
    required?: boolean;
    isCompact?: boolean;
    fixedWidth?: boolean;
    placeholder?: string;
    showResetIcon?: boolean;
    ariaLabel?: string;
    ariaLabelledby?: string;
    ariaDescribedby?: string;
};
declare const _default: import('vue').DefineComponent<__VLS_Props, {
    container: Readonly<import('vue').ShallowRef<HTMLDivElement | null>>;
    element: Readonly<import('vue').ShallowRef<HTMLInputElement | null>>;
    openButton: Readonly<import('vue').ShallowRef<HTMLButtonElement | null>>;
}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    reset: () => any;
    keydown: (event: KeyboardEvent) => any;
    mousedown: () => any;
    mouseup: () => any;
    open: () => any;
    inputFocus: () => any;
    leave: () => any;
    insertText: (text: string) => any;
}, string, import('vue').PublicProps, Readonly<__VLS_Props> & Readonly<{
    onReset?: (() => any) | undefined;
    onKeydown?: ((event: KeyboardEvent) => any) | undefined;
    onMousedown?: (() => any) | undefined;
    onMouseup?: (() => any) | undefined;
    onOpen?: (() => any) | undefined;
    onInputFocus?: (() => any) | undefined;
    onLeave?: (() => any) | undefined;
    onInsertText?: ((text: string) => any) | undefined;
}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {
    container: HTMLDivElement;
    element: HTMLInputElement;
    openButton: HTMLButtonElement;
}, any>;
export default _default;

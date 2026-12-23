type __VLS_Props = {
    file: File;
    isError: boolean;
    errorMessage?: string;
    isLoading: boolean;
    isRemoving: boolean;
    isCompact?: boolean;
};
declare const _default: import('vue').DefineComponent<__VLS_Props, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    remove: () => any;
}, string, import('vue').PublicProps, Readonly<__VLS_Props> & Readonly<{
    onRemove?: (() => any) | undefined;
}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {
    nameSlot: HTMLDivElement;
    nameElement: HTMLSpanElement;
}, HTMLDivElement>;
export default _default;

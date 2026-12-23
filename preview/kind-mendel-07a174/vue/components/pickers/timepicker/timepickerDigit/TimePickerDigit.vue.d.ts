type __VLS_Props = {
    value: string;
    /** Name of the segment, such as "heures". */
    label: string;
    unit: "h" | "m" | "s";
    withSeparator?: boolean;
    readOnly?: boolean;
};
declare const _default: import('vue').DefineComponent<__VLS_Props, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    input: (value: string) => any;
    step: (direction: 1 | -1) => any;
    leave: () => any;
}, string, import('vue').PublicProps, Readonly<__VLS_Props> & Readonly<{
    onInput?: ((value: string) => any) | undefined;
    onStep?: ((direction: 1 | -1) => any) | undefined;
    onLeave?: (() => any) | undefined;
}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, any>;
export default _default;

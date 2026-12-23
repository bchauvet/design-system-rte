import { SelectProps as CoreSelectProps } from '@design-system-rte/core/components/select/select.interface';
interface SelectProps extends Omit<CoreSelectProps, "id" | "value" | "width" | "onChange" | "onClear" | "labelId" | "readOnly" | "showResetIcon"> {
    id?: string;
    width?: number | string;
}
type __VLS_Props = SelectProps;
type __VLS_PublicProps = {
    "value"?: string | string[];
} & __VLS_Props;
declare function __VLS_template(): {
    attrs: Partial<{}>;
    slots: Readonly<{
        /** Content displayed above the options. */
        header?(): unknown;
        /** Content displayed below the options. */
        footer?(): unknown;
        /** Replaces the options. */
        body?(): unknown;
    }> & {
        /** Content displayed above the options. */
        header?(): unknown;
        /** Content displayed below the options. */
        footer?(): unknown;
        /** Replaces the options. */
        body?(): unknown;
    };
    refs: {
        element: HTMLDivElement;
    };
    rootEl: any;
};
type __VLS_TemplateResult = ReturnType<typeof __VLS_template>;
declare const __VLS_component: import('vue').DefineComponent<__VLS_PublicProps, {
    element: Readonly<import('vue').ShallowRef<HTMLDivElement | null>>;
}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    clear: () => any;
    "update:value": (value: string | string[]) => any;
}, string, import('vue').PublicProps, Readonly<__VLS_PublicProps> & Readonly<{
    onClear?: (() => any) | undefined;
    "onUpdate:value"?: ((value: string | string[]) => any) | undefined;
}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {
    element: HTMLDivElement;
}, any>;
declare const _default: __VLS_WithTemplateSlots<typeof __VLS_component, __VLS_TemplateResult["slots"]>;
export default _default;
type __VLS_WithTemplateSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};

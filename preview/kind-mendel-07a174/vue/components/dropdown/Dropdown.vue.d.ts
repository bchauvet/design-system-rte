import { DropdownProps as CoreDropdownProps } from '@design-system-rte/core/components/dropdown/dropdown.interface';
interface DropdownProps extends Omit<CoreDropdownProps, "onClose" | "disabled" | "autoOpen"> {
    /** Wraps the content in a list. Set it to false for a content other than DropdownItem. */
    isList?: boolean;
    hasMaxWidth?: boolean;
    overlayLevel?: "low" | "high";
    maxHeight?: number | string;
}
declare function __VLS_template(): {
    attrs: Partial<{}>;
    slots: Readonly<{
        /** Element that opens the dropdown. */
        trigger(): unknown;
        /** Content of the dropdown, usually DropdownItem components. */
        default?(): unknown;
        header?(): unknown;
        footer?(): unknown;
    }> & {
        /** Element that opens the dropdown. */
        trigger(): unknown;
        /** Content of the dropdown, usually DropdownItem components. */
        default?(): unknown;
        header?(): unknown;
        footer?(): unknown;
    };
    refs: {
        trigger: HTMLDivElement;
        dropdown: HTMLDivElement;
    };
    rootEl: any;
};
type __VLS_TemplateResult = ReturnType<typeof __VLS_template>;
declare const __VLS_component: import('vue').DefineComponent<DropdownProps, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    close: () => any;
    "update:isOpen": (isOpen: boolean) => any;
}, string, import('vue').PublicProps, Readonly<DropdownProps> & Readonly<{
    onClose?: (() => any) | undefined;
    "onUpdate:isOpen"?: ((isOpen: boolean) => any) | undefined;
}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {
    trigger: HTMLDivElement;
    dropdown: HTMLDivElement;
}, any>;
declare const _default: __VLS_WithTemplateSlots<typeof __VLS_component, __VLS_TemplateResult["slots"]>;
export default _default;
type __VLS_WithTemplateSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};

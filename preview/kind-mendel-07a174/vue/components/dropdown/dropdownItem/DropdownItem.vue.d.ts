import { DropdownItemProps as CoreDropdownItemProps } from '@design-system-rte/core/components/dropdown/dropdown.interface';
type __VLS_Props = Omit<CoreDropdownItemProps, "onClick">;
declare function __VLS_template(): {
    attrs: Partial<{}>;
    slots: Readonly<{
        /** DropdownItem components of a submenu. */
        default?(): unknown;
    }> & {
        /** DropdownItem components of a submenu. */
        default?(): unknown;
    };
    refs: {};
    rootEl: any;
};
type __VLS_TemplateResult = ReturnType<typeof __VLS_template>;
declare const __VLS_component: import('vue').DefineComponent<__VLS_Props, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    click: (event: MouseEvent | KeyboardEvent) => any;
}, string, import('vue').PublicProps, Readonly<__VLS_Props> & Readonly<{
    onClick?: ((event: MouseEvent | KeyboardEvent) => any) | undefined;
}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, any>;
declare const _default: __VLS_WithTemplateSlots<typeof __VLS_component, __VLS_TemplateResult["slots"]>;
export default _default;
type __VLS_WithTemplateSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};

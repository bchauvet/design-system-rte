import { DrawerProps as CoreDrawerProps } from '@design-system-rte/core/components/drawer/drawer.interface';
type DrawerCallback = "onClose" | "onClickToggle" | "onClickPrimaryButton" | "onClickSecondaryButton";
interface DrawerProps extends Omit<CoreDrawerProps, DrawerCallback> {
    width?: string;
}
declare function __VLS_template(): {
    attrs: Partial<{}>;
    slots: Readonly<{
        /** Content of the page, next to the drawer. Only for the responsive position. */
        default?(): unknown;
        /** Replaces the default header. */
        header?(): unknown;
        /** Content of the drawer. */
        content(): unknown;
        /** Replaces the default footer. */
        footer?(): unknown;
    }> & {
        /** Content of the page, next to the drawer. Only for the responsive position. */
        default?(): unknown;
        /** Replaces the default header. */
        header?(): unknown;
        /** Content of the drawer. */
        content(): unknown;
        /** Replaces the default footer. */
        footer?(): unknown;
    };
    refs: {};
    rootEl: any;
};
type __VLS_TemplateResult = ReturnType<typeof __VLS_template>;
declare const __VLS_component: import('vue').DefineComponent<DrawerProps, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    close: () => any;
    "update:isOpen": (isOpen: boolean) => any;
    clickPrimaryButton: () => any;
    clickSecondaryButton: () => any;
    clickToggle: () => any;
}, string, import('vue').PublicProps, Readonly<DrawerProps> & Readonly<{
    onClose?: (() => any) | undefined;
    "onUpdate:isOpen"?: ((isOpen: boolean) => any) | undefined;
    onClickPrimaryButton?: (() => any) | undefined;
    onClickSecondaryButton?: (() => any) | undefined;
    onClickToggle?: (() => any) | undefined;
}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, any>;
declare const _default: __VLS_WithTemplateSlots<typeof __VLS_component, __VLS_TemplateResult["slots"]>;
export default _default;
type __VLS_WithTemplateSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};

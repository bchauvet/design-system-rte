import { SideNavProps as CoreSideNavProps } from '@design-system-rte/core/components/side-nav/side-nav.interface';
type UnusedProp = "showHeader" | "showFooter" | "showScrollbar" | "autoCollapse" | "scrollable";
interface SideNavProps extends Omit<CoreSideNavProps, "isCollapsed" | "activeItem" | UnusedProp> {
    /** Initial state when `v-model:is-collapsed` is not used. */
    defaultCollapsed?: boolean;
    ariaLabel?: string;
}
type __VLS_Props = SideNavProps;
type __VLS_PublicProps = {
    "isCollapsed"?: boolean | undefined;
    "activeItem"?: string;
} & __VLS_Props;
declare function __VLS_template(): {
    attrs: Partial<{}>;
    slots: Readonly<{
        /** Content of the page, next to the navigation. */
        default?(): unknown;
        /** Replaces headerConfig. */
        header?(): unknown;
        /** Replaces footerItems and the collapse button. */
        footer?(): unknown;
    }> & {
        /** Content of the page, next to the navigation. */
        default?(): unknown;
        /** Replaces headerConfig. */
        header?(): unknown;
        /** Replaces footerItems and the collapse button. */
        footer?(): unknown;
    };
    refs: {};
    rootEl: HTMLDivElement;
};
type __VLS_TemplateResult = ReturnType<typeof __VLS_template>;
declare const __VLS_component: import('vue').DefineComponent<__VLS_PublicProps, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    "update:isCollapsed": (value: boolean | undefined) => any;
    "update:activeItem": (value: string) => any;
}, string, import('vue').PublicProps, Readonly<__VLS_PublicProps> & Readonly<{
    "onUpdate:isCollapsed"?: ((value: boolean | undefined) => any) | undefined;
    "onUpdate:activeItem"?: ((value: string) => any) | undefined;
}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, HTMLDivElement>;
declare const _default: __VLS_WithTemplateSlots<typeof __VLS_component, __VLS_TemplateResult["slots"]>;
export default _default;
type __VLS_WithTemplateSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};

import { BaseSideNavProps as CoreBaseSideNavProps } from '@design-system-rte/core/components/side-nav/side-nav.interface';
interface BaseSideNavProps extends Omit<CoreBaseSideNavProps, "showScrollbar" | "autoCollapse" | "scrollable"> {
    ariaLabel?: string;
}
declare function __VLS_template(): {
    attrs: Partial<{}>;
    slots: Readonly<{
        /** Content of the page, next to the panel. */
        default?(): unknown;
        header?(): unknown;
        body?(): unknown;
        footer?(): unknown;
    }> & {
        /** Content of the page, next to the panel. */
        default?(): unknown;
        header?(): unknown;
        body?(): unknown;
        footer?(): unknown;
    };
    refs: {};
    rootEl: HTMLDivElement;
};
type __VLS_TemplateResult = ReturnType<typeof __VLS_template>;
declare const __VLS_component: import('vue').DefineComponent<BaseSideNavProps, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<BaseSideNavProps> & Readonly<{}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, HTMLDivElement>;
declare const _default: __VLS_WithTemplateSlots<typeof __VLS_component, __VLS_TemplateResult["slots"]>;
export default _default;
type __VLS_WithTemplateSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};

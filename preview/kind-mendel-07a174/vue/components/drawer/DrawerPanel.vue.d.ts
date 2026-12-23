import { DrawerProps as CoreDrawerProps } from '@design-system-rte/core/components/drawer/drawer.interface';
type DrawerCallback = "onClose" | "onClickToggle" | "onClickPrimaryButton" | "onClickSecondaryButton";
export interface DrawerPanelProps extends Omit<CoreDrawerProps, DrawerCallback> {
    isAnimating: boolean;
    panelWidth: number;
}
declare function __VLS_template(): {
    attrs: Partial<{}>;
    slots: Readonly<{
        header?(): unknown;
        content?(): unknown;
        footer?(): unknown;
    }> & {
        header?(): unknown;
        content?(): unknown;
        footer?(): unknown;
    };
    refs: {
        panel: HTMLDivElement;
    };
    rootEl: HTMLDivElement;
};
type __VLS_TemplateResult = ReturnType<typeof __VLS_template>;
declare const __VLS_component: import('vue').DefineComponent<DrawerPanelProps, {
    element: Readonly<import('vue').ShallowRef<HTMLDivElement | null>>;
    focusToggle: () => void | undefined;
}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    close: () => any;
    toggle: () => any;
    clickPrimaryButton: () => any;
    clickSecondaryButton: () => any;
}, string, import('vue').PublicProps, Readonly<DrawerPanelProps> & Readonly<{
    onClose?: (() => any) | undefined;
    onToggle?: (() => any) | undefined;
    onClickPrimaryButton?: (() => any) | undefined;
    onClickSecondaryButton?: (() => any) | undefined;
}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {
    panel: HTMLDivElement;
}, HTMLDivElement>;
declare const _default: __VLS_WithTemplateSlots<typeof __VLS_component, __VLS_TemplateResult["slots"]>;
export default _default;
type __VLS_WithTemplateSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};

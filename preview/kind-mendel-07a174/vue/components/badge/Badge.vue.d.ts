import { BadgeProps } from '@design-system-rte/core/components/badge/badge.interface';
declare function __VLS_template(): {
    attrs: Partial<{}>;
    slots: Readonly<{
        /** Element the badge is placed on. Without it, the badge stands alone. */
        default?(): unknown;
    }> & {
        /** Element the badge is placed on. Without it, the badge stands alone. */
        default?(): unknown;
    };
    refs: {};
    rootEl: HTMLDivElement;
};
type __VLS_TemplateResult = ReturnType<typeof __VLS_template>;
declare const __VLS_component: import('vue').DefineComponent<BadgeProps, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<BadgeProps> & Readonly<{}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, HTMLDivElement>;
declare const _default: __VLS_WithTemplateSlots<typeof __VLS_component, __VLS_TemplateResult["slots"]>;
export default _default;
type __VLS_WithTemplateSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};

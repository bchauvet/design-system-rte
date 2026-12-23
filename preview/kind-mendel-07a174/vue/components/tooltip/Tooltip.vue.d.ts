import { TooltipProps as CoreTooltipProps } from '@design-system-rte/core/components/tooltip/tooltip.interface';
import { StyleValue } from 'vue';
interface TooltipProps extends CoreTooltipProps {
    triggerStyles?: StyleValue;
    /** Lets the trigger receive the focus. Set it to false when the slot is already focusable. */
    shouldFocusTrigger?: boolean;
    /** Opens the tooltip only when a text of the trigger is truncated. */
    showOnEllipsis?: boolean;
    preventOpening?: boolean;
}
declare function __VLS_template(): {
    attrs: Partial<{}>;
    slots: {
        default?(_: {}): any;
    };
    refs: {
        trigger: HTMLDivElement;
        tooltip: HTMLDivElement;
    };
    rootEl: any;
};
type __VLS_TemplateResult = ReturnType<typeof __VLS_template>;
declare const __VLS_component: import('vue').DefineComponent<TooltipProps, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<TooltipProps> & Readonly<{}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {
    trigger: HTMLDivElement;
    tooltip: HTMLDivElement;
}, any>;
declare const _default: __VLS_WithTemplateSlots<typeof __VLS_component, __VLS_TemplateResult["slots"]>;
export default _default;
type __VLS_WithTemplateSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};

import { PopoverProps as CorePopoverProps } from '@design-system-rte/core/components/popover/popover.interface';
import { StyleValue } from 'vue';
interface PopoverProps extends Omit<CorePopoverProps, "onClickPrimaryButton" | "onClickSecondaryButton"> {
    triggerStyles?: StyleValue;
    ariaLabel?: string;
}
declare function __VLS_template(): {
    attrs: Partial<{}>;
    slots: Readonly<{
        /** Element that opens the popover. */
        default(): unknown;
    }> & {
        /** Element that opens the popover. */
        default(): unknown;
    };
    refs: {
        trigger: HTMLDivElement;
        popover: HTMLDivElement;
    };
    rootEl: any;
};
type __VLS_TemplateResult = ReturnType<typeof __VLS_template>;
declare const __VLS_component: import('vue').DefineComponent<PopoverProps, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    clickPrimaryButton: () => any;
    clickSecondaryButton: () => any;
}, string, import('vue').PublicProps, Readonly<PopoverProps> & Readonly<{
    onClickPrimaryButton?: (() => any) | undefined;
    onClickSecondaryButton?: (() => any) | undefined;
}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {
    trigger: HTMLDivElement;
    popover: HTMLDivElement;
}, any>;
declare const _default: __VLS_WithTemplateSlots<typeof __VLS_component, __VLS_TemplateResult["slots"]>;
export default _default;
type __VLS_WithTemplateSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};

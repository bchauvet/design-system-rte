import { CardProps as CoreCardProps } from '@design-system-rte/core/components/card/card.interface';
interface CardProps extends CoreCardProps {
    /** @deprecated Listening to `click` already provides clickable behavior. */
    clickable?: boolean;
    role?: string;
    ariaLabel?: string;
    ariaLabelledby?: string;
    /** Set by `@click`. Declared as a prop so that the card knows whether it is listened to. */
    onClick?: () => void;
}
declare function __VLS_template(): {
    attrs: Partial<{}>;
    slots: {
        default?(_: {}): any;
    };
    refs: {
        card: HTMLDivElement;
    };
    rootEl: any;
};
type __VLS_TemplateResult = ReturnType<typeof __VLS_template>;
declare const __VLS_component: import('vue').DefineComponent<CardProps, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    click: () => any;
}, string, import('vue').PublicProps, Readonly<CardProps> & Readonly<{
    onClick?: (() => any) | undefined;
}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {
    card: HTMLDivElement;
}, any>;
declare const _default: __VLS_WithTemplateSlots<typeof __VLS_component, __VLS_TemplateResult["slots"]>;
export default _default;
type __VLS_WithTemplateSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};

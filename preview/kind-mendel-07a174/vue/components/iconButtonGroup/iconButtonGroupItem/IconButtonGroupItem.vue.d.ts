import { TooltipProps } from '@design-system-rte/core/components/tooltip/tooltip.interface';
type __VLS_Props = {
    name: string;
    label: string;
    appearance: "brand" | "neutral";
    orientation: "horizontal" | "vertical";
    tooltipPosition: TooltipProps["position"];
    isActive: boolean;
    isFirst: boolean;
    isLast: boolean;
    isCompact?: boolean;
    isDisabled?: boolean;
    isGroupDisabled?: boolean;
};
declare const _default: import('vue').DefineComponent<__VLS_Props, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    click: () => any;
}, string, import('vue').PublicProps, Readonly<__VLS_Props> & Readonly<{
    onClick?: (() => any) | undefined;
}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, any>;
export default _default;

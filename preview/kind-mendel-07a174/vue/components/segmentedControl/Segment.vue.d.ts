import { SegmentProps as CoreSegmentProps } from '@design-system-rte/core/components/segmented-control/segmented-control.interface';
interface SegmentProps extends CoreSegmentProps {
    tabIndex: 0 | -1;
}
declare const _default: import('vue').DefineComponent<SegmentProps, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    click: () => any;
    focus: () => any;
}, string, import('vue').PublicProps, Readonly<SegmentProps> & Readonly<{
    onClick?: (() => any) | undefined;
    onFocus?: (() => any) | undefined;
}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, HTMLDivElement>;
export default _default;

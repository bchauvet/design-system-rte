import { SegmentedControlProps as CoreSegmentedControlProps } from '@design-system-rte/core/components/segmented-control/segmented-control.interface';
type __VLS_Props = Omit<CoreSegmentedControlProps, "selectedSegment" | "onChange">;
type __VLS_PublicProps = {
    "selectedSegment"?: string;
} & __VLS_Props;
declare const _default: import('vue').DefineComponent<__VLS_PublicProps, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    "update:selectedSegment": (value: string) => any;
}, string, import('vue').PublicProps, Readonly<__VLS_PublicProps> & Readonly<{
    "onUpdate:selectedSegment"?: ((value: string) => any) | undefined;
}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {
    container: HTMLDivElement;
}, any>;
export default _default;

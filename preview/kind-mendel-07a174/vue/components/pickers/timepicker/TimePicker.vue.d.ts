import { TimeFormat, TimePickerProps as CoreTimePickerProps } from '@design-system-rte/core/components/timepicker/timepicker.interface';
interface TimePickerProps extends Omit<CoreTimePickerProps, "id" | "value" | "onChange" | "labelId" | "readonly"> {
    id?: string;
    required?: boolean;
}
type __VLS_Props = TimePickerProps;
type __VLS_PublicProps = {
    "value"?: TimeFormat;
} & __VLS_Props;
declare const _default: import('vue').DefineComponent<__VLS_PublicProps, {
    element: import('vue').ComputedRef<HTMLInputElement | null>;
}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    "update:value": (value: TimeFormat) => any;
}, string, import('vue').PublicProps, Readonly<__VLS_PublicProps> & Readonly<{
    "onUpdate:value"?: ((value: TimeFormat) => any) | undefined;
}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {
    menu: HTMLDivElement;
}, any>;
export default _default;

import { DateRangePickerProps as CoreDateRangePickerProps, DateRangePickerValue } from '@design-system-rte/core/components/daterangepicker/daterangepicker.interface';
interface DateRangePickerProps extends Omit<CoreDateRangePickerProps, "id" | "value" | "defaultValue" | "onChange" | "onValidate" | "onCancel" | "labelId" | "labelPosition" | "showLabel" | "readOnly"> {
    id?: string;
    defaultValue?: DateRangePickerValue;
}
type __VLS_Props = DateRangePickerProps;
type __VLS_PublicProps = {
    "value"?: DateRangePickerValue;
} & __VLS_Props;
declare const _default: import('vue').DefineComponent<__VLS_PublicProps, {
    startElement: import('vue').ComputedRef<HTMLInputElement | null>;
    endElement: import('vue').ComputedRef<HTMLInputElement | null>;
}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    cancel: () => any;
    "update:value": (value: DateRangePickerValue) => any;
    validate: () => any;
}, string, import('vue').PublicProps, Readonly<__VLS_PublicProps> & Readonly<{
    onCancel?: (() => any) | undefined;
    "onUpdate:value"?: ((value: DateRangePickerValue) => any) | undefined;
    onValidate?: (() => any) | undefined;
}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {
    inputs: HTMLDivElement;
}, any>;
export default _default;

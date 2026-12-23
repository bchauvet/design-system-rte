import { DatepickerProps as CoreDatepickerProps } from '@design-system-rte/core/components/datepicker/datepicker.interface';
interface DatePickerProps extends Omit<CoreDatepickerProps, "id" | "value" | "onChange" | "onValidate" | "onCancel" | "labelId" | "labelPosition" | "showLabel" | "readOnly" | "isDisabled"> {
    id?: string;
}
type __VLS_Props = DatePickerProps;
type __VLS_PublicProps = {
    "value"?: Date | null;
} & __VLS_Props;
declare const _default: import('vue').DefineComponent<__VLS_PublicProps, {
    element: import('vue').ComputedRef<HTMLInputElement | null>;
}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    cancel: () => any;
    "update:value": (value: Date | null) => any;
    validate: () => any;
}, string, import('vue').PublicProps, Readonly<__VLS_PublicProps> & Readonly<{
    onCancel?: (() => any) | undefined;
    "onUpdate:value"?: ((value: Date | null) => any) | undefined;
    onValidate?: (() => any) | undefined;
}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, any>;
export default _default;

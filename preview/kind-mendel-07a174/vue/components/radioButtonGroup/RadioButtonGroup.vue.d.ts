import { RadioButtonGroupProps as CoreRadioButtonGroupProps } from '@design-system-rte/core/components/radio-button-group/radio-button-group.interface';
type __VLS_Props = Omit<CoreRadioButtonGroupProps, "selectedValue" | "onValueChange">;
type __VLS_PublicProps = {
    "selectedValue"?: string;
} & __VLS_Props;
declare const _default: import('vue').DefineComponent<__VLS_PublicProps, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    "update:selectedValue": (value: string) => any;
}, string, import('vue').PublicProps, Readonly<__VLS_PublicProps> & Readonly<{
    "onUpdate:selectedValue"?: ((value: string) => any) | undefined;
}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {
    fieldset: HTMLFieldSetElement;
}, any>;
export default _default;

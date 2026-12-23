import { RadioButtonProps as CoreRadioButtonProps } from '@design-system-rte/core/components/radio-button/radio-button.interface';
interface RadioButtonProps extends Omit<CoreRadioButtonProps, "label" | "disabled" | "error" | "errorMessage" | "readOnly"> {
    id?: string;
    ariaLabelledby?: string;
    ariaDescribedby?: string;
}
declare const _default: import('vue').DefineComponent<RadioButtonProps, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    change: (event: Event) => any;
}, string, import('vue').PublicProps, Readonly<RadioButtonProps> & Readonly<{
    onChange?: ((event: Event) => any) | undefined;
}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, any>;
export default _default;

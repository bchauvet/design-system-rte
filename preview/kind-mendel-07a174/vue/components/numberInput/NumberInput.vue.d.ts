import { NumberInputProps as CoreNumberInputProps } from '@design-system-rte/core/components/number-input/number-input.interface';
interface NumberInputProps extends Omit<CoreNumberInputProps, "id" | "label" | "value" | "onChange" | "hasLabel" | "hasUnit" | "hasAssistiveText" | "labelId" | "showLabel" | "assistiveTextLink" | "readonly" | "showResetIcon"> {
    id?: string;
    label?: string;
    ariaLabel?: string;
    ariaLabelledby?: string;
}
type __VLS_Props = NumberInputProps;
type __VLS_PublicProps = {
    "value"?: number | null;
} & __VLS_Props;
declare const _default: import('vue').DefineComponent<__VLS_PublicProps, {
    element: Readonly<import('vue').ShallowRef<HTMLInputElement | null>>;
}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    "update:value": (value: number | null) => any;
}, string, import('vue').PublicProps, Readonly<__VLS_PublicProps> & Readonly<{
    "onUpdate:value"?: ((value: number | null) => any) | undefined;
}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {
    element: HTMLInputElement;
}, any>;
export default _default;

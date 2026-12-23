import { SwitchProps as CoreSwitchProps } from '@design-system-rte/core/components/switch/switch.interface';
interface SwitchProps extends Omit<CoreSwitchProps, "checked"> {
    id?: string;
    disabled?: boolean;
    readOnly?: boolean;
    ariaLabel?: string;
    ariaLabelledby?: string;
}
type __VLS_Props = SwitchProps;
type __VLS_PublicProps = {
    "checked"?: boolean | undefined;
} & __VLS_Props;
declare const _default: import('vue').DefineComponent<__VLS_PublicProps, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    "update:checked": (value: boolean | undefined) => any;
}, string, import('vue').PublicProps, Readonly<__VLS_PublicProps> & Readonly<{
    "onUpdate:checked"?: ((value: boolean | undefined) => any) | undefined;
}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {
    input: HTMLInputElement;
}, any>;
export default _default;

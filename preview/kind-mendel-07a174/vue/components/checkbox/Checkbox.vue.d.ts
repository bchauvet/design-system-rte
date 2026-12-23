import { CheckboxProps as CoreCheckboxProps } from '@design-system-rte/core/components/checkbox/checkbox.interface';
interface CheckboxProps extends Omit<CoreCheckboxProps, "id"> {
    id?: string;
    /** Initial state when `v-model:checked` is not used. */
    defaultChecked?: boolean;
}
type __VLS_Props = CheckboxProps;
type __VLS_PublicProps = {
    "checked"?: boolean | undefined;
} & __VLS_Props;
declare const _default: import('vue').DefineComponent<__VLS_PublicProps, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    "update:checked": (value: boolean | undefined) => any;
}, string, import('vue').PublicProps, Readonly<__VLS_PublicProps> & Readonly<{
    "onUpdate:checked"?: ((value: boolean | undefined) => any) | undefined;
}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, any>;
export default _default;

import { TextareaProps as CoreTextareaProps } from '@design-system-rte/core/components/textarea/textarea.interface';
interface TextareaProps extends Omit<CoreTextareaProps, "value" | "showHandleIcon" | "showScrollBar"> {
    id?: string;
    maxLength?: number;
    disabled?: boolean;
    readOnly?: boolean;
    placeholder?: string;
    ariaLabelledby?: string;
}
type __VLS_Props = TextareaProps;
type __VLS_PublicProps = {
    "value"?: string;
} & __VLS_Props;
declare const _default: import('vue').DefineComponent<__VLS_PublicProps, {
    element: Readonly<import('vue').ShallowRef<HTMLTextAreaElement | null>>;
}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    "update:value": (value: string) => any;
}, string, import('vue').PublicProps, Readonly<__VLS_PublicProps> & Readonly<{
    "onUpdate:value"?: ((value: string) => any) | undefined;
}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {
    element: HTMLTextAreaElement;
}, any>;
export default _default;

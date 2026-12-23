import { BaseTextInputProps as CoreBaseTextInputProps } from '@design-system-rte/core/components/text-input/text-input.interface';
import { StyleValue } from 'vue';
export interface BaseTextInputProps extends Omit<CoreBaseTextInputProps, "id" | "value" | "rightIconSize" | "onRightIconClick"> {
    id?: string;
    required?: boolean;
    maxLength?: number;
    disabled?: boolean;
    readOnly?: boolean;
    width?: string;
    inputStyle?: StyleValue;
}
type __VLS_Props = BaseTextInputProps;
type __VLS_PublicProps = {
    "value"?: string;
} & __VLS_Props;
declare function __VLS_template(): {
    attrs: Partial<{}>;
    slots: Readonly<{
        /** Content placed after the field, such as a button. */
        right?(): unknown;
    }> & {
        /** Content placed after the field, such as a button. */
        right?(): unknown;
    };
    refs: {
        element: HTMLInputElement;
    };
    rootEl: any;
};
type __VLS_TemplateResult = ReturnType<typeof __VLS_template>;
declare const __VLS_component: import('vue').DefineComponent<__VLS_PublicProps, {
    element: Readonly<import('vue').ShallowRef<HTMLInputElement | null>>;
}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    rightIconClick: () => any;
    enterKeyDown: (value: string) => any;
    "update:value": (value: string) => any;
}, string, import('vue').PublicProps, Readonly<__VLS_PublicProps> & Readonly<{
    onRightIconClick?: (() => any) | undefined;
    onEnterKeyDown?: ((value: string) => any) | undefined;
    "onUpdate:value"?: ((value: string) => any) | undefined;
}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {
    element: HTMLInputElement;
}, any>;
declare const _default: __VLS_WithTemplateSlots<typeof __VLS_component, __VLS_TemplateResult["slots"]>;
export default _default;
type __VLS_WithTemplateSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};

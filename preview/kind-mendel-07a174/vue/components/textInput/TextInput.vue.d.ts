import { TextInputProps as CoreTextInputProps } from '@design-system-rte/core/components/text-input/text-input.interface';
interface TextInputProps extends Omit<CoreTextInputProps, "id" | "rightIconSize" | "onRightIconClick"> {
    id?: string;
    required?: boolean;
    maxLength?: number;
    disabled?: boolean;
    readOnly?: boolean;
    width?: string;
}
declare const _default: import('vue').DefineComponent<TextInputProps, {
    element: import('vue').ComputedRef<HTMLInputElement | null>;
}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    "update:value": (value: string) => any;
    rightIconClick: () => any;
    enterKeyDown: (value: string) => any;
}, string, import('vue').PublicProps, Readonly<TextInputProps> & Readonly<{
    "onUpdate:value"?: ((value: string) => any) | undefined;
    onRightIconClick?: (() => any) | undefined;
    onEnterKeyDown?: ((value: string) => any) | undefined;
}>, {
    width: string;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {
    baseTextInput: ({
        $: import('vue').ComponentInternalInstance;
        $data: {};
        $props: {
            readonly value?: string | undefined;
            readonly id?: string | undefined;
            readonly required?: boolean | undefined;
            readonly maxLength?: number | undefined;
            readonly disabled?: boolean | undefined;
            readonly readOnly?: boolean | undefined;
            readonly width?: string | undefined;
            readonly inputStyle?: import('vue').StyleValue;
            readonly error?: boolean | undefined;
            readonly label?: string | undefined;
            readonly errorMessage?: string | undefined;
            readonly placeholder?: string | undefined;
            readonly compactSpacing?: boolean | undefined;
            readonly labelPosition?: import('@design-system-rte/core/components/text-input/text-input.interface').LabelPosition | undefined;
            readonly showLabelRequirement?: boolean | undefined;
            readonly assistiveTextLabel?: string | undefined;
            readonly assistiveAppearance?: import('@design-system-rte/core/components/text-input/text-input.interface').AssistiveAppearance | undefined;
            readonly showAssistiveIcon?: boolean | undefined;
            readonly defaultValue?: string | undefined;
            readonly showCounter?: boolean | undefined;
            readonly leftIcon?: string | undefined;
            readonly rightIconAction?: import('@design-system-rte/core/components/text-input/text-input.interface').RightIconAction | undefined;
            readonly highlighted?: boolean | undefined;
            readonly "onUpdate:value"?: ((value: string) => any) | undefined;
            readonly onRightIconClick?: (() => any) | undefined;
            readonly onEnterKeyDown?: ((value: string) => any) | undefined;
        } & import('vue').VNodeProps & import('vue').AllowedComponentProps & import('vue').ComponentCustomProps;
        $attrs: import('vue').Attrs;
        $refs: {
            [x: string]: unknown;
        } & {
            element: HTMLInputElement;
        };
        $slots: Readonly<{
            [name: string]: import('vue').Slot<any> | undefined;
        }>;
        $root: import('vue').ComponentPublicInstance | null;
        $parent: import('vue').ComponentPublicInstance | null;
        $host: Element | null;
        $emit: ((event: "update:value", value: string) => void) & ((event: "rightIconClick") => void) & ((event: "enterKeyDown", value: string) => void);
        $el: any;
        $options: import('vue').ComponentOptionsBase<Readonly<{
            value?: string;
        } & import('./baseTextInput/BaseTextInput.vue').BaseTextInputProps> & Readonly<{
            "onUpdate:value"?: ((value: string) => any) | undefined;
            onRightIconClick?: (() => any) | undefined;
            onEnterKeyDown?: ((value: string) => any) | undefined;
        }>, {
            element: Readonly<import('vue').ShallowRef<HTMLInputElement | null>>;
        }, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
            "update:value": (value: string) => any;
            rightIconClick: () => any;
            enterKeyDown: (value: string) => any;
        }, string, {}, {}, string, {}, import('vue').GlobalComponents, import('vue').GlobalDirectives, string, import('vue').ComponentProvideOptions> & {
            beforeCreate?: (() => void) | (() => void)[];
            created?: (() => void) | (() => void)[];
            beforeMount?: (() => void) | (() => void)[];
            mounted?: (() => void) | (() => void)[];
            beforeUpdate?: (() => void) | (() => void)[];
            updated?: (() => void) | (() => void)[];
            activated?: (() => void) | (() => void)[];
            deactivated?: (() => void) | (() => void)[];
            beforeDestroy?: (() => void) | (() => void)[];
            beforeUnmount?: (() => void) | (() => void)[];
            destroyed?: (() => void) | (() => void)[];
            unmounted?: (() => void) | (() => void)[];
            renderTracked?: ((e: import('vue').DebuggerEvent) => void) | ((e: import('vue').DebuggerEvent) => void)[];
            renderTriggered?: ((e: import('vue').DebuggerEvent) => void) | ((e: import('vue').DebuggerEvent) => void)[];
            errorCaptured?: ((err: unknown, instance: import('vue').ComponentPublicInstance | null, info: string) => boolean | void) | ((err: unknown, instance: import('vue').ComponentPublicInstance | null, info: string) => boolean | void)[];
        };
        $forceUpdate: () => void;
        $nextTick: typeof import('vue').nextTick;
        $watch<T extends string | ((...args: any) => any)>(source: T, cb: T extends (...args: any) => infer R ? (...args: [R, R, import('@vue/reactivity').OnCleanup]) => any : (...args: [any, any, import('@vue/reactivity').OnCleanup]) => any, options?: import('vue').WatchOptions): import('vue').WatchStopHandle;
    } & Readonly<{}> & Omit<Readonly<{
        value?: string;
    } & import('./baseTextInput/BaseTextInput.vue').BaseTextInputProps> & Readonly<{
        "onUpdate:value"?: ((value: string) => any) | undefined;
        onRightIconClick?: (() => any) | undefined;
        onEnterKeyDown?: ((value: string) => any) | undefined;
    }>, "element"> & {
        element: HTMLInputElement | null;
    } & {} & import('vue').ComponentCustomProperties & {} & {
        $slots: Readonly<{
            right?(): unknown;
        }> & {
            right?(): unknown;
        };
    }) | null;
}, any>;
export default _default;

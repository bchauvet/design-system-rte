import { ModalProps as CoreModalProps } from '@design-system-rte/core/components/modal/modal.interface';
interface ModalProps extends Omit<CoreModalProps, "id"> {
    id?: string;
}
declare function __VLS_template(): {
    attrs: Partial<{}>;
    slots: Readonly<{
        /** Content displayed after the description. */
        default?(): unknown;
        /** Main action, usually a Button. */
        primaryButton(): unknown;
        /** Secondary action, usually a Button. */
        secondaryButton?(): unknown;
    }> & {
        /** Content displayed after the description. */
        default?(): unknown;
        /** Main action, usually a Button. */
        primaryButton(): unknown;
        /** Secondary action, usually a Button. */
        secondaryButton?(): unknown;
    };
    refs: {
        dialog: HTMLDialogElement;
    };
    rootEl: any;
};
type __VLS_TemplateResult = ReturnType<typeof __VLS_template>;
declare const __VLS_component: import('vue').DefineComponent<ModalProps, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    close: () => any;
    "update:isOpen": (isOpen: boolean) => any;
}, string, import('vue').PublicProps, Readonly<ModalProps> & Readonly<{
    onClose?: (() => any) | undefined;
    "onUpdate:isOpen"?: ((isOpen: boolean) => any) | undefined;
}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {
    dialog: HTMLDialogElement;
}, any>;
declare const _default: __VLS_WithTemplateSlots<typeof __VLS_component, __VLS_TemplateResult["slots"]>;
export default _default;
type __VLS_WithTemplateSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};

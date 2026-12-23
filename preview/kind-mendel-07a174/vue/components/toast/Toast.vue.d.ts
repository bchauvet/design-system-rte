import { ToastProps as CoreToastProps } from '@design-system-rte/core/components/toast/toast.interface';
type __VLS_Props = Omit<CoreToastProps, "onClose" | "onActionButtonClick">;
declare const _default: import('vue').DefineComponent<__VLS_Props, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    close: () => any;
    "update:isOpen": (isOpen: boolean) => any;
    actionButtonClick: () => any;
}, string, import('vue').PublicProps, Readonly<__VLS_Props> & Readonly<{
    onClose?: (() => any) | undefined;
    "onUpdate:isOpen"?: ((isOpen: boolean) => any) | undefined;
    onActionButtonClick?: (() => any) | undefined;
}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, any>;
export default _default;

import { BannerProps as CoreBannerProps, BannerType } from '@design-system-rte/core/components/banner/banner.interface';
interface BannerProps extends Omit<CoreBannerProps, "type" | "isOpen" | "onClose" | "actionCallback"> {
    type?: BannerType;
}
type __VLS_Props = BannerProps;
type __VLS_PublicProps = {
    "isOpen"?: boolean;
} & __VLS_Props;
declare const _default: import('vue').DefineComponent<__VLS_PublicProps, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    close: () => any;
    "update:isOpen": (value: boolean) => any;
    action: () => any;
}, string, import('vue').PublicProps, Readonly<__VLS_PublicProps> & Readonly<{
    onClose?: (() => any) | undefined;
    "onUpdate:isOpen"?: ((value: boolean) => any) | undefined;
    onAction?: (() => any) | undefined;
}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {
    banner: HTMLElement;
}, any>;
export default _default;

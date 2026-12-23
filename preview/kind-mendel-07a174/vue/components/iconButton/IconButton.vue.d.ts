import { ButtonType } from '@design-system-rte/core/components/button/button.interface';
import { IconButtonProps as CoreIconButtonProps } from '@design-system-rte/core/components/button/icon-button/icon-button.interface';
interface IconButtonProps extends Omit<CoreIconButtonProps, "showBadge" | "badgeSize"> {
    type?: ButtonType;
}
declare const _default: import('vue').DefineComponent<IconButtonProps, {
    element: Readonly<import('vue').ShallowRef<HTMLButtonElement | null>>;
}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    click: (event: MouseEvent) => any;
}, string, import('vue').PublicProps, Readonly<IconButtonProps> & Readonly<{
    onClick?: ((event: MouseEvent) => any) | undefined;
}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {
    element: HTMLButtonElement;
}, any>;
export default _default;

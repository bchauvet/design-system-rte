import { ButtonProps as CoreButtonProps, ButtonType } from '@design-system-rte/core/components/button/button.interface';
interface ButtonProps extends Omit<CoreButtonProps, "showBadge" | "badgeSize"> {
    type?: ButtonType;
}
declare const _default: import('vue').DefineComponent<ButtonProps, {
    element: Readonly<import('vue').ShallowRef<HTMLButtonElement | null>>;
}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    click: (event: MouseEvent) => any;
}, string, import('vue').PublicProps, Readonly<ButtonProps> & Readonly<{
    onClick?: ((event: MouseEvent) => any) | undefined;
}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {
    element: HTMLButtonElement;
}, any>;
export default _default;

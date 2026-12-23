import { ButtonType } from '@design-system-rte/core/components/button/button.interface';
import { IconButtonToggleProps as CoreIconButtonToggleProps } from '@design-system-rte/core/components/button/icon-button/icon-button.interface';
interface IconButtonToggleProps extends Omit<CoreIconButtonToggleProps, "selected" | "showBadge" | "badgeSize"> {
    type?: ButtonType;
}
type __VLS_Props = IconButtonToggleProps;
type __VLS_PublicProps = {
    "selected"?: boolean | undefined;
} & __VLS_Props;
declare const _default: import('vue').DefineComponent<__VLS_PublicProps, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    click: (event: MouseEvent) => any;
    "update:selected": (value: boolean | undefined) => any;
}, string, import('vue').PublicProps, Readonly<__VLS_PublicProps> & Readonly<{
    onClick?: ((event: MouseEvent) => any) | undefined;
    "onUpdate:selected"?: ((value: boolean | undefined) => any) | undefined;
}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, any>;
export default _default;

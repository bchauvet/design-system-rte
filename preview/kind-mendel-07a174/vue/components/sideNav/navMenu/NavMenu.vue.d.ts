import { NavItemProps } from '@design-system-rte/core/components/side-nav/nav-item/nav-item.interface';
import { NavMenuProps as CoreNavMenuProps } from '@design-system-rte/core/components/side-nav/nav-menu/nav-menu.interface';
type __VLS_Props = {
    item: NavItemProps & Partial<CoreNavMenuProps>;
    isNested: boolean;
};
declare const _default: import('vue').DefineComponent<__VLS_Props, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<__VLS_Props> & Readonly<{}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, HTMLLIElement>;
export default _default;

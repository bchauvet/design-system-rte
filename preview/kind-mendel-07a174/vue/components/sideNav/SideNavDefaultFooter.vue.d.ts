import { DividerAppearance } from '@design-system-rte/core/components/divider/divider.interface';
import { NavItemProps } from '@design-system-rte/core/components/side-nav/nav-item/nav-item.interface';
import { SideNavAppearance } from '@design-system-rte/core/components/side-nav/side-nav.interface';
type __VLS_Props = {
    items?: NavItemProps[];
    collapsible?: boolean;
    isCollapsed: boolean;
    /** Label of the button that collapses or expands the navigation. */
    collapseLabel: string;
    appearance: SideNavAppearance;
    dividerAppearance: DividerAppearance;
};
declare const _default: import('vue').DefineComponent<__VLS_Props, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    toggle: () => any;
}, string, import('vue').PublicProps, Readonly<__VLS_Props> & Readonly<{
    onToggle?: (() => any) | undefined;
}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, HTMLDivElement>;
export default _default;

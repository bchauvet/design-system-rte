import { NavItemProps } from '@design-system-rte/core/components/side-nav/nav-item/nav-item.interface';
/** Element and attributes of a navigation item: a link when it has an address, a button otherwise. */
export declare function useNavLink(getItem: () => NavItemProps, isCollapsed: () => boolean): import('vue').ComputedRef<{
    component: string;
    attrs: {
        role: string;
        "aria-label": string | undefined;
    };
} | {
    component: import('../../../provider/navigation').LinkComponent;
    attrs: {
        target: string | undefined;
        rel: string | undefined;
        "aria-label": string | undefined;
        href: string | undefined;
        to?: undefined;
        role?: undefined;
    } | {
        target: string | undefined;
        rel: string | undefined;
        "aria-label": string | undefined;
        to: string;
        href?: undefined;
        role?: undefined;
    };
}>;

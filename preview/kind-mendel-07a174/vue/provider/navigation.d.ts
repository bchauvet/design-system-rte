import { Component, ComputedRef, InjectionKey } from 'vue';
export type LinkComponent = Component | string;
export declare const NAVIGATION_LINK_COMPONENT: InjectionKey<ComputedRef<LinkComponent>>;
export declare function useNavigationLinkComponent(): ComputedRef<LinkComponent>;
/**
 * Returns the component to render for an address, with the prop holding its target.
 * A router would take an external address for an internal path, so these always use a native link.
 */
export declare function resolveLink(href: string | undefined, linkComponent: LinkComponent): {
    component: string;
    target: {
        href: string | undefined;
        to?: undefined;
    };
} | {
    component: LinkComponent;
    target: {
        to: string;
        href?: undefined;
    };
};

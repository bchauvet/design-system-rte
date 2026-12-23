import { computed, inject, type Component, type ComputedRef, type InjectionKey } from "vue";

export type LinkComponent = Component | string;

export const NAVIGATION_LINK_COMPONENT: InjectionKey<ComputedRef<LinkComponent>> = Symbol("navigation-link-component");

export function useNavigationLinkComponent(): ComputedRef<LinkComponent> {
  return inject(
    NAVIGATION_LINK_COMPONENT,
    computed(() => "a"),
  );
}

/** An address with a scheme (https:, mailto:...) or a host (//host/...) leaves the application. */
function isExternalAddress(href: string): boolean {
  return /^([a-z][a-z\d+.-]*:|\/\/)/i.test(href);
}

/**
 * Returns the component to render for an address, with the prop holding its target.
 * A router would take an external address for an internal path, so these always use a native link.
 */
export function resolveLink(href: string | undefined, linkComponent: LinkComponent) {
  if (linkComponent === "a" || href === undefined || isExternalAddress(href)) {
    return { component: "a", target: { href } };
  }
  return { component: linkComponent, target: { to: href } };
}

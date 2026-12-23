import { appendExternalLinkHint } from "@design-system-rte/core/components/link/link.constants";
import type { NavItemProps } from "@design-system-rte/core/components/side-nav/nav-item/nav-item.interface";
import { computed } from "vue";

import { resolveLink, useNavigationLinkComponent } from "../../../provider/navigation";

/** Element and attributes of a navigation item: a link when it has an address, a button otherwise. */
export function useNavLink(getItem: () => NavItemProps, isCollapsed: () => boolean) {
  const linkComponent = useNavigationLinkComponent();

  return computed(() => {
    const { href, externalLink, label } = getItem();
    if (!href) {
      return { component: "span", attrs: { role: "button", "aria-label": isCollapsed() ? label : undefined } };
    }

    const { component, target } = resolveLink(href, linkComponent.value);
    const collapsedLabel = externalLink ? appendExternalLinkHint(label) : label;
    return {
      component,
      attrs: {
        ...target,
        target: externalLink ? "_blank" : undefined,
        rel: externalLink ? "noopener noreferrer" : undefined,
        "aria-label": isCollapsed() ? collapsedLabel : undefined,
      },
    };
  });
}

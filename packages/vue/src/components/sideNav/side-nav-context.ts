import type { NavItemProps } from "@design-system-rte/core/components/side-nav/nav-item/nav-item.interface";
import type {
  SideNavAppearance,
  SideNavContrast,
} from "@design-system-rte/core/components/side-nav/side-nav.interface";
import { inject, provide, type InjectionKey } from "vue";

/** What the navigation shares with its items, whatever their depth. */
export interface SideNavContext {
  isCollapsed: () => boolean;
  appearance: () => SideNavAppearance;
  contrast: () => SideNavContrast;
  isActive: (item: NavItemProps) => boolean;
  activate: (item: NavItemProps) => void;
  isMenuOpen: (item: NavItemProps) => boolean;
  changeMenuOpen: (item: NavItemProps, isOpen: boolean) => void;
}

const SIDE_NAV_CONTEXT: InjectionKey<SideNavContext> = Symbol("side-nav-context");

export function provideSideNavContext(context: SideNavContext) {
  provide(SIDE_NAV_CONTEXT, context);
}

export function useSideNavContext(): SideNavContext {
  const context = inject(SIDE_NAV_CONTEXT);
  if (!context) {
    throw new Error("The items of a SideNav must be used within a SideNav");
  }
  return context;
}

import { NavItemProps } from '@design-system-rte/core/components/side-nav/nav-item/nav-item.interface';
import { SideNavAppearance, SideNavContrast } from '@design-system-rte/core/components/side-nav/side-nav.interface';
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
export declare function provideSideNavContext(context: SideNavContext): void;
export declare function useSideNavContext(): SideNavContext;

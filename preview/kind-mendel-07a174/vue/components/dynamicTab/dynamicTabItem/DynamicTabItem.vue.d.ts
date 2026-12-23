import { BadgeHolderProps } from '@design-system-rte/core/components/badge/badge.interface';
import { DynamicTabAppearance } from '@design-system-rte/core/components/dynamic-tab/dynamic-tab.interface';
interface DynamicTabItemProps extends Omit<BadgeHolderProps, "showBadge" | "badgeSize"> {
    id: string;
    index: number;
    title: string;
    appearance: DynamicTabAppearance;
    isActive: boolean;
    compactSpacing?: boolean;
    isEditable: boolean;
    isClosable: boolean;
    iconName?: string;
}
declare const _default: import('vue').DefineComponent<DynamicTabItemProps, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    select: () => any;
    close: () => any;
    rename: (title: string) => any;
}, string, import('vue').PublicProps, Readonly<DynamicTabItemProps> & Readonly<{
    onSelect?: (() => any) | undefined;
    onClose?: (() => any) | undefined;
    onRename?: ((title: string) => any) | undefined;
}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {
    tab: HTMLLIElement;
    input: HTMLInputElement;
}, HTMLLIElement>;
export default _default;

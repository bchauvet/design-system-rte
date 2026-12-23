import { BadgeHolderProps, BadgeSize } from '@design-system-rte/core/components/badge/badge.interface';
import { ButtonSize } from '@design-system-rte/core/components/button/common/common-button';
import { FunctionalComponent } from 'vue';
/**
 * Renders its slot as is. With `<component :is="badgeProps ? Badge : PassThrough">`, a button is
 * wrapped in a badge only when it has one, without repeating the button in the template.
 */
export declare const PassThrough: FunctionalComponent;
/** Props of the badge of a button, or null when there is nothing to display. */
export declare function getButtonBadgeProps({ badgeContent, badgeCount, badgeIcon, badgeType }: BadgeHolderProps, { buttonSize, badgeSize }: {
    buttonSize: ButtonSize;
    badgeSize: BadgeSize;
}): {
    badgeType: import('@design-system-rte/core/components/badge/badge.interface').BadgeType | undefined;
    size: BadgeSize;
    content: "number" | "icon" | "empty";
    count: number | undefined;
    icon: string | undefined;
} | null;

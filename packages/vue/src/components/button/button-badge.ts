import type { BadgeHolderProps, BadgeSize } from "@design-system-rte/core/components/badge/badge.interface";
import type { ButtonSize } from "@design-system-rte/core/components/button/common/common-button";
import type { FunctionalComponent } from "vue";

/**
 * Renders its slot as is. With `<component :is="badgeProps ? Badge : PassThrough">`, a button is
 * wrapped in a badge only when it has one, without repeating the button in the template.
 */
export const PassThrough: FunctionalComponent = (_, { slots }) => slots.default?.();

/** Props of the badge of a button, or null when there is nothing to display. */
export function getButtonBadgeProps(
  { badgeContent, badgeCount, badgeIcon, badgeType }: BadgeHolderProps,
  { buttonSize, badgeSize }: { buttonSize: ButtonSize; badgeSize: BadgeSize },
) {
  const hasCount = badgeContent === "number" && !!badgeCount && badgeCount > 0;
  const hasIcon = badgeContent === "icon" && !!badgeIcon;
  if (!hasCount && !hasIcon) {
    return null;
  }

  return {
    badgeType,
    size: badgeSize,
    content: buttonSize === "s" ? ("empty" as const) : badgeContent,
    count: badgeCount,
    icon: badgeIcon,
  };
}

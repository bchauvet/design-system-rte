<script setup lang="ts">
import { shouldDisplayBadge } from "@design-system-rte/core/components/badge/badge.utils";
import type { DropdownItemProps as CoreDropdownItemProps } from "@design-system-rte/core/components/dropdown/dropdown.interface";
import { DropdownManager } from "@design-system-rte/core/components/dropdown/DropdownManager";
import {
  ARROW_DOWN_KEY,
  ARROW_UP_KEY,
  ENTER_KEY,
  ESCAPE_KEY,
  SPACE_KEY,
  TAB_KEY,
} from "@design-system-rte/core/constants/keyboard/keyboard.constants";
import { computed, watchEffect } from "vue";

import Badge from "../../badge/Badge.vue";
import Checkbox from "../../checkbox/Checkbox.vue";
import Divider from "../../divider/Divider.vue";
import Icon from "../../icon/Icon.vue";
import Link from "../../link/Link.vue";
import { useDropdownContext, useSubmenuState } from "../dropdown-context";
import { focusActiveItem, focusFirstItem } from "../dropdown-focus";
import Dropdown from "../Dropdown.vue";

import style from "./DropdownItem.module.scss";

defineOptions({ inheritAttrs: false });

const {
  label = "",
  leftIcon,
  hasIndent,
  href,
  disabled,
  showBadge,
  badgeContent,
  badgeCount,
  badgeIcon,
  isSelected,
  isIndeterminate,
  hasCheckbox,
} = defineProps<Omit<CoreDropdownItemProps, "onClick">>();

const emit = defineEmits<{ click: [event: MouseEvent | KeyboardEvent] }>();

const slots = defineSlots<{
  /** DropdownItem components of a submenu. */
  default?(): unknown;
}>();

const parent = useDropdownContext();
const submenuId = `${parent?.dropdownId}-${label.replace(/\s+/g, "")}`;
const { isOpen: isSubmenuOpen, open: openSubmenu } = useSubmenuState(submenuId);

const hasBadge = computed(() => shouldDisplayBadge({ showBadge: !!showBadge, badgeContent, badgeCount, badgeIcon }));
const ariaChecked = computed(() => {
  if (!hasCheckbox) {
    return undefined;
  }
  return isIndeterminate ? "mixed" : isSelected;
});

watchEffect(() => {
  if (hasIndent && leftIcon) {
    console.warn(
      `DropdownItem: 'hasIndent' prop is ignored when 'leftIcon' is provided : displaying icon '${leftIcon}' for dropdownitem with label '${label}' without indentation.`,
    );
  }
});

function closeSiblingSubmenus() {
  if (parent) {
    DropdownManager.closeSubMenus(parent.dropdownId);
  }
}

function handleMouseOver() {
  closeSiblingSubmenus();
  if (slots.default && !disabled) {
    openSubmenu();
  }
}

// Captured: a router link would otherwise navigate before the item is told about the click.
function blockDisabledClick(event: MouseEvent) {
  if (disabled) {
    event.preventDefault();
    event.stopPropagation();
  }
}

function handleClick(event: MouseEvent | KeyboardEvent) {
  event.stopPropagation();
  const item = event.currentTarget as HTMLElement;
  const link = item.querySelector("a");

  // Passed on to the link, whose own click comes back here.
  if (link && !link.contains(event.target as Node)) {
    link.click();
    return;
  }

  emit("click", event);
  if (parent?.isAutoClosed()) {
    parent.closeRoot();
    // The focus is about to disappear with the menu. A field is left alone: the page may open the
    // menu again when the field receives the focus.
    if (item.contains(document.activeElement) && !parent.isRootTriggerField()) {
      parent.focusRootTrigger();
    }
  }
}

const ITEM_KEYS = [SPACE_KEY, ENTER_KEY, TAB_KEY, ARROW_DOWN_KEY, ARROW_UP_KEY, ESCAPE_KEY];

function handleKeyDown(event: KeyboardEvent) {
  if (!ITEM_KEYS.includes(event.key)) {
    return;
  }
  event.preventDefault();

  if (disabled || ![SPACE_KEY, ENTER_KEY].includes(event.key)) {
    return;
  }
  if (slots.default && !href) {
    openSubmenu();
  } else {
    handleClick(event);
  }
}

function handleKeyUp(event: KeyboardEvent) {
  if (event.key !== TAB_KEY) {
    return;
  }
  if (event.shiftKey) {
    if (parent?.parentId) {
      focusActiveItem(parent.parentId);
    }
  } else if (isSubmenuOpen.value) {
    focusFirstItem(submenuId);
  }
}
</script>

<template>
  <Dropdown v-if="$slots.default" has-parent :dropdown-id="submenuId" :is-open="isSubmenuOpen">
    <template #trigger>
      <li
        :class="style['dropdown-item']"
        :data-active="isSubmenuOpen"
        :data-disabled="disabled"
        :data-critical="isCritical"
        role="menuitem"
        aria-haspopup="true"
        :aria-expanded="isSubmenuOpen"
        :aria-disabled="disabled || undefined"
        tabindex="0"
        v-bind="$attrs"
        @mouseover="handleMouseOver"
        @focusin="closeSiblingSubmenus"
        @keydown="handleKeyDown"
        @keyup="handleKeyUp"
      >
        <span v-if="hasIndent" style="width: 20px" />
        <Icon
          v-if="leftIcon"
          :name="leftIcon"
          :class="style['dropdown-item-icon']"
          :appearance="isSubmenuOpen ? 'filled' : 'outlined'"
        />
        <Link
          v-if="href"
          :href="href"
          :external-link="externalLink"
          :label="label"
          :class="style['dropdown-item-link']"
          style="text-decoration: none; color: inherit"
        />
        <span v-else style="flex: 2">{{ label }}</span>
        <Icon name="arrow-chevron-right" :class="style['dropdown-item-icon']" />
      </li>
      <div v-if="hasSeparator" :class="style['dropdown-divider']"><Divider /></div>
    </template>
    <slot />
  </Dropdown>
  <template v-else>
    <li
      :class="style['dropdown-item']"
      :data-active="isSelected"
      :data-disabled="disabled"
      :data-critical="isCritical"
      :role="hasCheckbox ? 'menuitemcheckbox' : 'menuitem'"
      :aria-checked="ariaChecked"
      :aria-disabled="disabled || undefined"
      tabindex="0"
      v-bind="$attrs"
      @click.capture="blockDisabledClick"
      @click="handleClick"
      @mouseover="handleMouseOver"
      @focusin="closeSiblingSubmenus"
      @keydown="handleKeyDown"
      @keyup="handleKeyUp"
    >
      <!-- Only shows the state: the item receives the clicks and the focus. -->
      <Checkbox
        v-if="hasCheckbox"
        :checked="isSelected"
        :indeterminate="isIndeterminate"
        :is-disabled="disabled"
        aria-hidden="true"
        inert
        tabindex="-1"
        style="pointer-events: none"
      />
      <span v-if="hasIndent && !leftIcon" style="width: 20px" />
      <Icon v-if="leftIcon" :name="leftIcon" :class="style['dropdown-item-icon']" />
      <Link
        v-if="href"
        :href="href"
        :external-link="externalLink"
        :label="label"
        :class="style['dropdown-item-link']"
        style="text-decoration: none; color: inherit"
      />
      <span v-else style="flex: 2">{{ label }}</span>
      <div v-if="trailingText">{{ trailingText }}</div>
      <Badge
        v-if="hasBadge"
        :count="badgeCount"
        :content="badgeContent"
        :icon="badgeIcon"
        :badge-type="badgeType"
        :size="badgeSize"
      />
    </li>
    <div v-if="hasSeparator" :class="style['dropdown-divider']"><Divider /></div>
  </template>
</template>

<script setup lang="ts">
import { EXTERNAL_LINK_HINT } from "@design-system-rte/core/components/link/link.constants";
import type { NavItemProps } from "@design-system-rte/core/components/side-nav/nav-item/nav-item.interface";
import { shouldDisplaySideNavBadge } from "@design-system-rte/core/components/side-nav/nav-item/nav-item.utils";
import type { NavMenuProps as CoreNavMenuProps } from "@design-system-rte/core/components/side-nav/nav-menu/nav-menu.interface";
import { ENTER_KEY, ESCAPE_KEY, SPACE_KEY } from "@design-system-rte/core/constants/keyboard/keyboard.constants";
import { computed, useId } from "vue";

import Icon from "../../icon/Icon.vue";
import navItemStyle from "../navItem/NavItem.module.scss";
import NavItems from "../NavItems.vue";
import NavBadge from "../shared/NavBadge.vue";
import NavLabel from "../shared/NavLabel.vue";
import NavTooltip from "../shared/NavTooltip.vue";
import { useNavLink } from "../shared/useNavLink";
import { useSideNavContext } from "../side-nav-context";

import style from "./NavMenu.module.scss";

const { item } = defineProps<{ item: NavItemProps & Partial<CoreNavMenuProps>; isNested: boolean }>();

const sideNav = useSideNavContext();
const isCollapsed = computed(() => sideNav.isCollapsed());
const isOpen = computed(() => sideNav.isMenuOpen(item));
const link = useNavLink(
  () => item,
  () => isCollapsed.value,
);

const submenuId = `nav-menu-content-${useId()}`;
const hasChevron = computed(() => !isCollapsed.value && item.hasMenuIcon !== false);
const hasRightContent = computed(
  () => !isCollapsed.value && (shouldDisplaySideNavBadge(item.badge) || hasChevron.value),
);

function toggle() {
  item.onClick?.();
  sideNav.changeMenuOpen(item, !isOpen.value);
}

function handleKeyDown(event: KeyboardEvent) {
  if (event.key === ENTER_KEY || event.key === SPACE_KEY) {
    event.preventDefault();
    toggle();
  } else if (event.key === ESCAPE_KEY && isOpen.value) {
    event.preventDefault();
    sideNav.changeMenuOpen(item, false);
  }
}
</script>

<template>
  <li
    :id="item.id"
    :class="style.navMenuContainer"
    :data-collapsed="isCollapsed"
    :data-appearance="sideNav.appearance()"
    :data-nested="isNested"
    :data-open="isOpen"
    :data-active="item.active"
  >
    <NavTooltip :label="item.label" :is-collapsed="isCollapsed">
      <component
        :is="link.component"
        v-bind="link.attrs"
        :class="style.navMenu"
        tabindex="0"
        :role="isCollapsed ? link.attrs.role : 'button'"
        :aria-expanded="isCollapsed ? undefined : isOpen"
        :aria-controls="isCollapsed ? undefined : submenuId"
        @click="toggle"
        @keydown="handleKeyDown"
      >
        <div :class="style.menuContentLeft">
          <NavLabel :item="item" :is-collapsed="isCollapsed" :is-nested="isNested" :icon-class="style.icon" />
        </div>
        <div v-if="hasRightContent" :class="style.menuContentRight">
          <NavBadge :badge="item.badge" />
          <Icon v-if="hasChevron" name="arrow-chevron-right" :class="style.menuIcon" :data-open="isOpen" />
        </div>
        <span v-if="item.externalLink && item.href && !isCollapsed" :class="navItemStyle.srOnly">
          , {{ EXTERNAL_LINK_HINT }}
        </span>
      </component>
    </NavTooltip>
    <NavItems
      v-if="!isCollapsed"
      :id="submenuId"
      :class="style.nestedMenu"
      :items="item.items ?? []"
      is-nested
      :data-open="isOpen"
      :inert="!isOpen"
    />
  </li>
</template>

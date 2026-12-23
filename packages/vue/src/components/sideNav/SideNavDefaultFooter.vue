<script setup lang="ts">
import type { DividerAppearance } from "@design-system-rte/core/components/divider/divider.interface";
import type { NavItemProps } from "@design-system-rte/core/components/side-nav/nav-item/nav-item.interface";
import { getNavItemLabelIconSize } from "@design-system-rte/core/components/side-nav/nav-item/nav-item.utils";
import type { SideNavAppearance } from "@design-system-rte/core/components/side-nav/side-nav.interface";

import Divider from "../divider/Divider.vue";
import Icon from "../icon/Icon.vue";

import navItemStyle from "./navItem/NavItem.module.scss";
import NavItems from "./NavItems.vue";
import NavTooltip from "./shared/NavTooltip.vue";
import style from "./SideNav.module.scss";

defineProps<{
  items?: NavItemProps[];
  collapsible?: boolean;
  isCollapsed: boolean;
  /** Label of the button that collapses or expands the navigation. */
  collapseLabel: string;
  appearance: SideNavAppearance;
  dividerAppearance: DividerAppearance;
}>();

const emit = defineEmits<{ toggle: [] }>();
</script>

<template>
  <div :class="style.sideNavFooterContainer">
    <div v-if="items?.length" :class="style.sideNavFooterItems"><NavItems :items="items" /></div>
    <Divider :appearance="dividerAppearance" />
    <div :class="style.sideNavFooter">
      <div v-if="collapsible" :class="style.collapsibleSection">
        <NavTooltip :label="collapseLabel" :is-collapsed="isCollapsed">
          <button
            type="button"
            :class="[navItemStyle.navItemContainer, style.collapseButton]"
            :data-collapsed="isCollapsed"
            :data-appearance="appearance"
            :aria-label="isCollapsed ? collapseLabel : undefined"
            @click="emit('toggle')"
          >
            <span :class="navItemStyle.navItem">
              <span :class="navItemStyle.navItemLeft">
                <Icon
                  :name="isCollapsed ? 'arrow-double-right' : 'arrow-double-left'"
                  :class="navItemStyle.icon"
                  :size="getNavItemLabelIconSize(false, isCollapsed)"
                />
                <span v-if="!isCollapsed">{{ collapseLabel }}</span>
              </span>
            </span>
          </button>
        </NavTooltip>
      </div>
    </div>
  </div>
</template>

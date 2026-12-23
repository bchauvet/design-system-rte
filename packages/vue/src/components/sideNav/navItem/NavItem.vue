<script setup lang="ts">
import { EXTERNAL_LINK_HINT } from "@design-system-rte/core/components/link/link.constants";
import type { NavItemProps as CoreNavItemProps } from "@design-system-rte/core/components/side-nav/nav-item/nav-item.interface";
import { ENTER_KEY, SPACE_KEY } from "@design-system-rte/core/constants/keyboard/keyboard.constants";
import { computed, ref } from "vue";

import { PassThrough } from "../../button/button-badge";
import NavBadge from "../shared/NavBadge.vue";
import NavLabel from "../shared/NavLabel.vue";
import NavTooltip from "../shared/NavTooltip.vue";
import { useNavLink } from "../shared/useNavLink";
import { useSideNavContext } from "../side-nav-context";

import style from "./NavItem.module.scss";

const { item } = defineProps<{ item: CoreNavItemProps; isNested: boolean }>();

const sideNav = useSideNavContext();
const isCollapsed = computed(() => sideNav.isCollapsed());
const link = useNavLink(
  () => item,
  () => isCollapsed.value,
);
const isFocused = ref(false);

function handleClick() {
  if (item.href) {
    sideNav.activate(item);
  }
  item.onClick?.();
}

function handleKeyDown(event: KeyboardEvent) {
  if (event.key === ENTER_KEY || event.key === SPACE_KEY) {
    event.preventDefault();
    handleClick();
  }
}
</script>

<template>
  <NavTooltip :label="item.label" :is-collapsed="isCollapsed">
    <component
      :is="item.href ? link.component : 'div'"
      :id="item.id"
      v-bind="item.href ? link.attrs : undefined"
      :class="style.navItemContainer"
      :aria-current="item.href && sideNav.isActive(item) ? 'page' : undefined"
      :data-collapsed="isCollapsed"
      :data-appearance="sideNav.appearance()"
      :data-nested="isNested"
      :data-active="sideNav.isActive(item)"
      :data-focused="isFocused || undefined"
      @click="handleClick"
    >
      <component
        :is="item.href ? PassThrough : 'span'"
        v-bind="
          item.href
            ? undefined
            : {
                ...link.attrs,
                class: style.navItem,
                tabindex: 0,
                onKeydown: handleKeyDown,
                onFocus: () => (isFocused = true),
                onBlur: () => (isFocused = false),
              }
        "
      >
        <div :class="style.navItemLeft">
          <NavLabel :item="item" :is-collapsed="isCollapsed" :is-nested="isNested" :icon-class="style.icon" />
        </div>
        <div :class="style.navItemRight"><NavBadge v-if="!isCollapsed" :badge="item.badge" /></div>
      </component>
      <span v-if="item.externalLink && item.href && !isCollapsed" :class="style.srOnly"
        >, {{ EXTERNAL_LINK_HINT }}</span
      >
    </component>
  </NavTooltip>
</template>

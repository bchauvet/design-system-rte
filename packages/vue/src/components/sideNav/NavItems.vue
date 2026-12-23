<script setup lang="ts">
import type { NavItemProps } from "@design-system-rte/core/components/side-nav/nav-item/nav-item.interface";
import { getDividerAppearanceBySideNavTheme } from "@design-system-rte/core/components/side-nav/side-nav.constants";
import { computed } from "vue";

import Divider from "../divider/Divider.vue";

import NavItem from "./navItem/NavItem.vue";
import NavMenu from "./navMenu/NavMenu.vue";
import { useSideNavContext } from "./side-nav-context";

defineProps<{ items: NavItemProps[]; isNested?: boolean }>();

const sideNav = useSideNavContext();
const dividerAppearance = computed(() => getDividerAppearanceBySideNavTheme(sideNav.appearance(), sideNav.contrast()));
</script>

<template>
  <ul>
    <template v-for="item in items" :key="item.id ?? item.label">
      <NavMenu v-if="item.items?.length" :item="item" :is-nested="isNested" />
      <li v-else><NavItem :item="item" :is-nested="isNested" /></li>
      <li v-if="item.hasDivider" aria-hidden="true"><Divider :appearance="dividerAppearance" /></li>
    </template>
  </ul>
</template>

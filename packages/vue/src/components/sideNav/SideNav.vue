<script setup lang="ts">
import type { NavItemProps } from "@design-system-rte/core/components/side-nav/nav-item/nav-item.interface";
import type { NavMenuProps } from "@design-system-rte/core/components/side-nav/nav-menu/nav-menu.interface";
import { getDividerAppearanceBySideNavTheme } from "@design-system-rte/core/components/side-nav/side-nav.constants";
import type { SideNavProps as CoreSideNavProps } from "@design-system-rte/core/components/side-nav/side-nav.interface";
import {
  getSideNavConfigurationIssues,
  shouldUseSideNavDefaultFooter,
} from "@design-system-rte/core/components/side-nav/side-nav.utils";
import { computed, ref, watch, watchEffect } from "vue";

import BaseSideNav from "./baseSideNav/BaseSideNav.vue";
import NavItems from "./NavItems.vue";
import { provideSideNavContext } from "./side-nav-context";
import style from "./SideNav.module.scss";
import SideNavDefaultFooter from "./SideNavDefaultFooter.vue";
import SideNavDefaultHeader from "./SideNavDefaultHeader.vue";
import SideNavHeaderContainer from "./SideNavHeaderContainer.vue";

// The other props of the core interface have no effect on the React component either.
type UnusedProp = "showHeader" | "showFooter" | "showScrollbar" | "autoCollapse" | "scrollable";

interface SideNavProps extends Omit<CoreSideNavProps, "isCollapsed" | "activeItem" | UnusedProp> {
  /** Initial state when `v-model:is-collapsed` is not used. */
  defaultCollapsed?: boolean;
  ariaLabel?: string;
}

const TRANSITION_DURATION = 300;

const {
  size = "m",
  items,
  headerConfig,
  footerItems,
  collapsible,
  defaultCollapsed,
  appearance = "brand",
  contrast = "high",
  openCollapseText = "Ouvrir le menu",
  closeCollapseText = "Réduire le menu",
} = defineProps<SideNavProps>();

// The undefined default tells "not provided" from "expanded".
const isCollapsedModel = defineModel<boolean | undefined>("isCollapsed", { default: undefined });
const activeItem = defineModel<string>("activeItem");

const slots = defineSlots<{
  /** Content of the page, next to the navigation. */
  default?(): unknown;
  /** Replaces headerConfig. */
  header?(): unknown;
  /** Replaces footerItems and the collapse button. */
  footer?(): unknown;
}>();

const isCollapsed = computed(() => isCollapsedModel.value ?? defaultCollapsed);
const dividerAppearance = computed(() => getDividerAppearanceBySideNavTheme(appearance, contrast));
const hasDefaultFooter = computed(() => shouldUseSideNavDefaultFooter(slots.footer, footerItems, collapsible));

// The version is displayed again at the end of the transition.
const isVersionVisible = ref(true);
watch(
  isCollapsed,
  (isNowCollapsed, _, onCleanup) => {
    if (isNowCollapsed) {
      isVersionVisible.value = false;
      return;
    }
    const timeoutId = setTimeout(() => {
      isVersionVisible.value = true;
    }, TRANSITION_DURATION);
    onCleanup(() => clearTimeout(timeoutId));
  },
  { immediate: true },
);

watchEffect(() => {
  const issue = getSideNavConfigurationIssues({
    hasCustomHeader: !!slots.header,
    hasHeaderConfig: !!headerConfig,
    hasCustomFooter: !!slots.footer,
    hasFooterItems: !!footerItems?.length,
    collapsible,
  });
  if (issue) {
    console.warn(issue);
  }
});

// Menus opened or closed by the user, until the items change.
const menuStates = ref(new Map<string, boolean>());
watch(
  () => items,
  () => menuStates.value.clear(),
);

const getMenuKey = ({ id, label }: NavItemProps) => id ?? label;

provideSideNavContext({
  isCollapsed: () => isCollapsed.value,
  appearance: () => appearance,
  contrast: () => contrast,
  isActive: (item) => item.active ?? (!!item.id && item.id === activeItem.value),
  activate: ({ id }) => {
    activeItem.value = id;
  },
  isMenuOpen: (item) => menuStates.value.get(getMenuKey(item)) ?? !!(item as NavMenuProps).open,
  changeMenuOpen: (item, isOpen) => {
    menuStates.value.set(getMenuKey(item), isOpen);
    (item as NavMenuProps).onOpenChange?.(isOpen);
  },
});
</script>

<template>
  <BaseSideNav
    :size="size"
    :is-collapsed="isCollapsed"
    :appearance="appearance"
    :contrast="contrast"
    :aria-label="ariaLabel"
  >
    <template v-if="$slots.header || headerConfig" #header>
      <SideNavHeaderContainer
        v-if="$slots.header"
        :is-collapsed="isCollapsed"
        :appearance="appearance"
        :divider-appearance="dividerAppearance"
      >
        <slot name="header" />
      </SideNavHeaderContainer>
      <SideNavDefaultHeader
        v-else-if="headerConfig"
        :header-config="headerConfig"
        :is-collapsed="isCollapsed"
        :is-version-visible="isVersionVisible"
        :appearance="appearance"
        :divider-appearance="dividerAppearance"
      />
    </template>
    <template #body>
      <div :class="style.sideNavBody"><NavItems v-if="items?.length" :items="items" /></div>
    </template>
    <template v-if="$slots.footer || hasDefaultFooter" #footer>
      <slot name="footer">
        <SideNavDefaultFooter
          :items="footerItems"
          :collapsible="collapsible"
          :is-collapsed="isCollapsed"
          :collapse-label="isCollapsed ? openCollapseText : closeCollapseText"
          :appearance="appearance"
          :divider-appearance="dividerAppearance"
          @toggle="isCollapsedModel = !isCollapsed"
        />
      </slot>
    </template>
    <template v-if="$slots.default" #default><slot /></template>
  </BaseSideNav>
</template>

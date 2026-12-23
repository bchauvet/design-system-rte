<script setup lang="ts">
import {
  HEADER_DEFAULT_BREADCRUMBS_ARIA_LABEL,
  HEADER_DEFAULT_NAV_ARIA_LABEL,
} from "@design-system-rte/core/components/header/header.constants";
import type { HeaderProps as CoreHeaderProps } from "@design-system-rte/core/components/header/header.interface";
import { appendExternalLinkHint } from "@design-system-rte/core/components/link/link.constants";
import { computed } from "vue";

import { resolveLink, useNavigationLinkComponent } from "../../provider/navigation";
import Avatar from "../avatar/Avatar.vue";
import Breadcrumbs from "../breadcrumbs/Breadcrumbs.vue";
import Button from "../button/Button.vue";
import Divider from "../divider/Divider.vue";
import IconButton from "../iconButton/IconButton.vue";
import Searchbar from "../searchbar/Searchbar.vue";

import { useIsMobile, useVisibleOnScrollUp } from "./header-responsive";
import style from "./Header.module.scss";
import HeaderMobile from "./headerMobile/HeaderMobile.vue";

type HeaderCallback =
  "onActionButtonClick" | "onIconButtonClick" | "onSearchActiveChange" | "onMobileMenuClick" | "onMobileMenuClose";

const {
  appearance = "brand",
  compactSpacing,
  hasLeftSection = true,
  hasRightSection = true,
  hasSearchbar = true,
  hasAvatar = true,
  navigationAriaLabel = HEADER_DEFAULT_NAV_ARIA_LABEL,
  navigationItems = [],
  isSticky,
  showAtScrollUp,
  homeLink = "/",
  mobileSearchButtonAriaLabel = "Rechercher",
} = defineProps<Omit<CoreHeaderProps, "isMobileMenuOpen" | HeaderCallback>>();

const isMobileMenuOpen = defineModel<boolean>("isMobileMenuOpen", { default: false });
const searchValue = defineModel<string>("searchValue");

const emit = defineEmits<{
  search: [value: string];
  searchClear: [];
  /** The search field is unfolded or folded, on mobile. */
  searchActiveChange: [isActive: boolean];
  actionButtonClick: [];
  iconButtonClick: [iconName: string];
}>();

defineSlots<{
  /** Replaces the logo, the name and the version of the application. */
  leftSection?(): unknown;
  /** Displayed after the avatar. */
  rightSection?(): unknown;
  /** Content of the mobile menu. Takes precedence over mobileMenuItems. */
  mobileMenu?(): unknown;
}>();

const isMobile = useIsMobile();
const isVisible = useVisibleOnScrollUp(() => !!isSticky && !!showAtScrollUp);

const linkComponent = useNavigationLinkComponent();
const home = computed(() => resolveLink(homeLink, linkComponent.value));
const navigationLinks = computed(() =>
  navigationItems.map((item) => {
    const accessibleName = item.ariaLabel || item.label;
    return {
      ...item,
      ...resolveLink(item.href, item.externalLink ? "a" : linkComponent.value),
      accessibleName: item.externalLink ? appendExternalLinkHint(accessibleName) : accessibleName,
    };
  }),
);
</script>

<template>
  <header
    :class="style['rte-header']"
    :data-compact="compactSpacing"
    :data-appearance="appearance"
    :data-sticky="isSticky"
    :data-visible="isVisible"
  >
    <div :class="style['rte-header-main']" :data-compact="compactSpacing">
      <HeaderMobile
        v-if="isMobile"
        v-model:search-value="searchValue"
        :home-link="homeLink"
        :logo-src="logoSrc"
        :application-name="applicationName"
        :has-left-section="hasLeftSection"
        :compact-spacing="compactSpacing"
        :appearance="appearance"
        :has-searchbar="hasSearchbar"
        :searchbar-props="searchbarProps"
        :search-button-aria-label="mobileSearchButtonAriaLabel"
        :is-menu-open="isMobileMenuOpen"
        :menu-items="mobileMenuItems"
        :menu-icon-props="mobileMenuIconProps"
        @search="emit('search', $event)"
        @search-clear="emit('searchClear')"
        @search-active-change="emit('searchActiveChange', $event)"
        @menu-click="isMobileMenuOpen = !isMobileMenuOpen"
        @menu-close="isMobileMenuOpen = false"
      >
        <template v-if="$slots.leftSection" #leftSection><slot name="leftSection" /></template>
        <template v-if="$slots.mobileMenu" #menu><slot name="mobileMenu" /></template>
      </HeaderMobile>
      <div
        v-else
        style="display: flex; align-items: center; justify-content: space-between; width: 100%; align-self: stretch"
      >
        <div :class="style['rte-header-left']">
          <slot v-if="hasLeftSection" name="leftSection">
            <component
              :is="home.component"
              v-bind="home.target"
              :aria-label="applicationName ? undefined : 'Accueil'"
              :class="style['rte-header-home']"
            >
              <img v-if="logoSrc" :src="logoSrc" alt="" :class="style['rte-header-logo']" />
              <span v-if="applicationName" :class="style['rte-header-app-name']">{{ applicationName }}</span>
            </component>
            <div v-if="versionNumber && !compactSpacing" :class="style['rte-header-version']">
              <span>{{ versionNumber }}</span>
            </div>
          </slot>
        </div>
        <div v-if="navigationItems.length > 0" :class="style['rte-header-middle']">
          <nav :class="style['rte-header-nav']" :aria-label="navigationAriaLabel">
            <ul :class="style['rte-header-nav-list']">
              <li
                v-for="(link, index) in navigationLinks"
                :key="link.id ?? index"
                :class="style['rte-header-nav-item']"
                :data-disabled="link.disabled"
              >
                <component
                  :is="link.component"
                  v-bind="link.target"
                  :target="link.externalLink ? '_blank' : undefined"
                  :rel="link.externalLink ? 'noopener noreferrer' : undefined"
                  :aria-label="link.accessibleName"
                  :class="style['rte-header-nav-link']"
                  :aria-disabled="link.disabled"
                  :aria-current="link.active ? 'page' : undefined"
                  :tabindex="link.disabled ? -1 : 0"
                  :data-active="link.active"
                  :data-disabled="link.disabled"
                >
                  {{ link.label }}
                </component>
              </li>
            </ul>
          </nav>
        </div>
        <div v-if="hasRightSection" :class="style['rte-header-right']">
          <div>
            <Searchbar
              v-if="hasSearchbar"
              v-bind="searchbarProps"
              :value="searchValue ?? searchbarProps?.value"
              :appearance="appearance === 'brand' ? 'primary' : 'secondary'"
              :compact-spacing="compactSpacing"
              @update:value="searchValue = $event"
              @search="emit('search', $event)"
              @clear="emit('searchClear')"
            />
          </div>
          <Button
            v-if="actionButton"
            :label="actionButton.label"
            :icon="actionButton.iconName"
            :disabled="actionButton.disabled"
            :size="compactSpacing ? 's' : 'm'"
            :appearance="appearance"
            :hierarchy="appearance === 'brand' ? 'primary' : 'transparent'"
            @click="emit('actionButtonClick')"
          />
          <div v-if="iconButtons?.length" :class="style['rte-header-icon-buttons']">
            <div
              v-for="iconButton in iconButtons"
              :key="iconButton.id ?? iconButton.iconName"
              :class="style['rte-header-icon-button-wrapper']"
            >
              <IconButton
                :name="iconButton.iconName"
                :aria-label="iconButton.ariaLabel"
                :disabled="iconButton.disabled"
                :size="compactSpacing ? 'm' : 'l'"
                :appearance="appearance"
                :hierarchy="appearance === 'brand' ? 'text' : 'transparent'"
                :badge-count="iconButton.badge?.count"
                :badge-content="iconButton.badge?.content"
                :badge-icon="iconButton.badge?.icon"
                :badge-type="iconButton.badge?.badgeType"
                @click="emit('iconButtonClick', iconButton.iconName)"
              />
            </div>
          </div>
          <Avatar v-if="hasAvatar && avatarProps" v-bind="avatarProps" :size="compactSpacing ? 24 : 32" />
          <slot name="rightSection" />
        </div>
      </div>
    </div>
    <Divider v-if="hasDivider" />
    <div v-if="subHeaderConfig" :class="style['rte-header-subheader']" :data-is-compact="compactSpacing">
      <div :class="style['rte-header-breadcrumbs']">
        <Breadcrumbs
          :items="subHeaderConfig.items ?? []"
          :aria-label="subHeaderConfig.ariaLabel || HEADER_DEFAULT_BREADCRUMBS_ARIA_LABEL"
        />
      </div>
    </div>
  </header>
</template>

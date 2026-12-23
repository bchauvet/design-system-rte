<script setup lang="ts">
import type { DropdownItemProps } from "@design-system-rte/core/components/dropdown/dropdown.interface";
import type {
  HeaderAppearance,
  HeaderIconButtonConfig,
} from "@design-system-rte/core/components/header/header.interface";
import type { SearchBarProps } from "@design-system-rte/core/components/searchbar/searchbar.interface";
import { computed, ref, shallowRef, useTemplateRef, watch } from "vue";

import { resolveLink, useNavigationLinkComponent } from "../../../provider/navigation";
import Dropdown from "../../dropdown/Dropdown.vue";
import DropdownItem from "../../dropdown/dropdownItem/DropdownItem.vue";
import IconButton from "../../iconButton/IconButton.vue";
import Searchbar from "../../searchbar/Searchbar.vue";

import style from "./HeaderMobile.module.scss";

const { homeLink } = defineProps<{
  homeLink: string;
  logoSrc?: string;
  applicationName?: string;
  compactSpacing?: boolean;
  appearance: HeaderAppearance;
  hasLeftSection: boolean;
  hasSearchbar: boolean;
  searchbarProps?: SearchBarProps;
  searchButtonAriaLabel: string;
  isMenuOpen: boolean;
  menuItems?: DropdownItemProps[];
  menuIconProps?: HeaderIconButtonConfig;
}>();

const searchValue = defineModel<string>("searchValue");

const emit = defineEmits<{
  search: [value: string];
  searchClear: [];
  searchActiveChange: [isActive: boolean];
  menuClick: [];
  menuClose: [];
}>();

defineSlots<{ leftSection?(): unknown; menu?(): unknown }>();

const linkComponent = useNavigationLinkComponent();
const home = computed(() => resolveLink(homeLink, linkComponent.value));

const header = useTemplateRef<HTMLDivElement>("header");
const isSearchActive = ref(false);

// Function ref: a named ref to a component would end up in the published types.
const searchbar = shallowRef<InstanceType<typeof Searchbar> | null>(null);
function setSearchbar(instance: unknown) {
  searchbar.value = instance as InstanceType<typeof Searchbar> | null;
}

function setSearchActive(isActive: boolean) {
  isSearchActive.value = isActive;
  emit("searchActiveChange", isActive);
}

watch(isSearchActive, (isActive, _, onCleanup) => {
  if (isActive) {
    const cancelFocus = focusSearchField();
    document.addEventListener("mousedown", handleMouseDown);
    onCleanup(() => {
      cancelFocus();
      document.removeEventListener("mousedown", handleMouseDown);
    });
  }
});

/** The field can only receive the focus once its transition has made it visible. */
function focusSearchField(): () => void {
  let remainingFrames = 30;
  let frameId = requestAnimationFrame(function tryToFocus() {
    const field = searchbar.value?.element;
    field?.focus();
    if (field && document.activeElement !== field && remainingFrames-- > 0) {
      frameId = requestAnimationFrame(tryToFocus);
    }
  });
  return () => cancelAnimationFrame(frameId);
}

function handleMouseDown(event: MouseEvent) {
  if (!header.value?.contains(event.target as Node)) {
    setSearchActive(false);
  }
}
</script>

<template>
  <div
    ref="header"
    :class="style['rte-header-mobile']"
    :data-compact="compactSpacing"
    :data-search-state="isSearchActive ? 'open' : 'closed'"
  >
    <div :class="style['rte-header-left']">
      <slot v-if="hasLeftSection" name="leftSection">
        <component
          :is="home.component"
          v-if="logoSrc"
          v-bind="home.target"
          aria-label="Accueil"
          :class="style['rte-header-home']"
        >
          <img :src="logoSrc" alt="" :class="style['rte-header-logo']" />
        </component>
      </slot>
    </div>
    <div :class="style['rte-header-middle']">
      <span
        v-if="applicationName"
        :class="style['rte-header-app-name']"
        :data-is-searchbar-expanded="isSearchActive"
        :aria-hidden="isSearchActive || undefined"
      >
        {{ applicationName }}
      </span>
      <div v-if="hasSearchbar" :class="style['rte-header-search']">
        <div :class="style['rte-search-icon-container']" :data-is-searchbar-expanded="isSearchActive">
          <IconButton
            name="search"
            hierarchy="text"
            :compact-spacing="compactSpacing"
            :aria-label="searchButtonAriaLabel"
            :aria-expanded="isSearchActive"
            @click="setSearchActive(!isSearchActive)"
          />
        </div>
        <div :class="style['rte-searchbar-container']" :data-is-searchbar-expanded="isSearchActive">
          <Searchbar
            :ref="setSearchbar"
            v-bind="searchbarProps"
            :value="searchValue ?? searchbarProps?.value"
            :compact-spacing="compactSpacing"
            :appearance="appearance === 'brand' ? 'primary' : 'secondary'"
            width="100%"
            @update:value="searchValue = $event"
            @search="emit('search', $event)"
            @clear="emit('searchClear')"
          />
        </div>
      </div>
    </div>
    <div :class="style['rte-header-right']">
      <Dropdown
        v-if="$slots.menu || menuItems"
        :is-open="isMenuOpen"
        :is-list="!$slots.menu"
        alignment="end"
        @close="emit('menuClose')"
      >
        <template #trigger>
          <IconButton
            :name="menuIconProps?.iconName || 'menu'"
            :aria-expanded="isMenuOpen"
            :aria-label="menuIconProps?.ariaLabel || 'Menu'"
            appearance="neutral"
            hierarchy="transparent"
            :compact-spacing="compactSpacing"
            @click="emit('menuClick')"
          />
        </template>
        <slot name="menu">
          <DropdownItem v-for="(item, index) in menuItems" :key="index" v-bind="item" />
        </slot>
      </Dropdown>
    </div>
  </div>
</template>

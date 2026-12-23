<script setup lang="ts">
import type { DividerAppearance } from "@design-system-rte/core/components/divider/divider.interface";
import type {
  SideNavAppearance,
  SideNavHeaderConfig,
} from "@design-system-rte/core/components/side-nav/side-nav.interface";
import { ENTER_KEY, SPACE_KEY } from "@design-system-rte/core/constants/keyboard/keyboard.constants";
import { computed } from "vue";

import { resolveLink, useNavigationLinkComponent } from "../../provider/navigation";

import NavTooltip from "./shared/NavTooltip.vue";
import style from "./SideNav.module.scss";
import SideNavHeaderContainer from "./SideNavHeaderContainer.vue";

const { headerConfig } = defineProps<{
  headerConfig: SideNavHeaderConfig;
  isCollapsed: boolean;
  isVersionVisible: boolean;
  appearance: SideNavAppearance;
  dividerAppearance: DividerAppearance;
}>();

const linkComponent = useNavigationLinkComponent();

// A link, a button, or a simple text.
const title = computed(() => {
  const { link, onClick, ariaLabel } = headerConfig;
  if (link) {
    const { component, target } = resolveLink(link, linkComponent.value);
    return { component, attrs: { ...target, "aria-label": ariaLabel, onClick } };
  }
  if (onClick) {
    return {
      component: "div",
      attrs: { role: "button", tabindex: 0, "aria-label": ariaLabel, onClick, onKeydown: handleKeyDown },
    };
  }
  return { component: "div", attrs: {} };
});

function handleKeyDown(event: KeyboardEvent) {
  if (event.key === ENTER_KEY || event.key === SPACE_KEY) {
    event.preventDefault();
    headerConfig.onClick?.();
  }
}
</script>

<template>
  <SideNavHeaderContainer
    :is-collapsed="isCollapsed"
    :is-compact="!!headerConfig.isCompact"
    :appearance="appearance"
    :divider-appearance="dividerAppearance"
  >
    <NavTooltip :label="headerConfig.tooltip ?? headerConfig.title" :is-collapsed="isCollapsed">
      <component :is="title.component" v-bind="title.attrs" :class="style.sideNavHeaderTitleContainer">
        <div :class="style.sideNavHeaderTitle">
          <div :class="style.sideNavHeaderIdentifier">{{ headerConfig.identifier }}</div>
          <h1 v-if="!isCollapsed">{{ headerConfig.title }}</h1>
        </div>
      </component>
    </NavTooltip>
    <div v-if="!headerConfig.isCompact" :class="style.sideNavHeaderVersion" :data-hidden="!isVersionVisible">
      <span>{{ headerConfig.version }}</span>
    </div>
  </SideNavHeaderContainer>
</template>

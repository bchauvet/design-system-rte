<script setup lang="ts">
import { shouldDisplayBadge } from "@design-system-rte/core/components/badge/badge.utils";
import type { DropdownProps } from "@design-system-rte/core/components/dropdown/dropdown.interface";
import {
  splitButtonLeftIconSize,
  splitButtonRightIconSize,
} from "@design-system-rte/core/components/split-button/split-button.constants";
import type {
  SplitButtonItemProps,
  SplitButtonProps as CoreSplitButtonProps,
} from "@design-system-rte/core/components/split-button/split-button.interface";
import { ARROW_DOWN_KEY } from "@design-system-rte/core/constants/keyboard/keyboard.constants";
import { computed, ref, useTemplateRef } from "vue";

import { useContainerAttrs } from "../../composables/useContainerAttrs";
import Badge from "../badge/Badge.vue";
import { PassThrough } from "../button/button-badge";
import Dropdown from "../dropdown/Dropdown.vue";
import DropdownItem from "../dropdown/dropdownItem/DropdownItem.vue";
import Icon from "../icon/Icon.vue";

import style from "./SplitButton.module.scss";

export interface SplitButtonOption extends SplitButtonItemProps {
  onClick?: (event: MouseEvent | KeyboardEvent) => void;
}

// showIcon and Disabled have no effect on the React component either.
interface SplitButtonProps extends Omit<CoreSplitButtonProps, "options" | "showIcon" | "Disabled"> {
  options: SplitButtonOption[];
  disabled?: boolean;
}

defineOptions({ inheritAttrs: false });

const {
  appearance = "primary",
  size = "m",
  position = "bottom-start",
  showBadge,
  badgeContent,
  badgeCount,
  badgeIcon,
  badgeType,
  badgeSize,
} = defineProps<SplitButtonProps>();

const emit = defineEmits<{ click: [event: MouseEvent] }>();

const { containerAttrs, inputAttrs: buttonAttrs } = useContainerAttrs();

const element = useTemplateRef<HTMLButtonElement>("element");
defineExpose({ element });

const isMenuOpen = ref(false);

const menuPlacement = computed(() => {
  const [side, alignment] = position.split("-");
  return { position: side as DropdownProps["position"], alignment: alignment as DropdownProps["alignment"] };
});

const badgeProps = computed(() =>
  shouldDisplayBadge({ showBadge: !!showBadge, badgeContent, badgeCount, badgeIcon })
    ? { count: badgeCount, content: badgeContent, icon: badgeIcon, badgeType, size: badgeSize }
    : undefined,
);

function handleMenuKeyDown(event: KeyboardEvent) {
  if (event.key === ARROW_DOWN_KEY) {
    event.preventDefault();
    isMenuOpen.value = true;
  }
}
</script>

<template>
  <div
    v-bind="containerAttrs"
    :class="style.splitButtonContainer"
    :data-size="size"
    :data-compact-spacing="compactSpacing"
  >
    <button
      ref="element"
      type="button"
      :class="style.splitButtonLeft"
      :data-appearance="appearance"
      :data-size="size"
      :disabled="disabled"
      v-bind="buttonAttrs"
      @click="emit('click', $event)"
    >
      <Icon v-if="icon" :name="icon" :size="splitButtonLeftIconSize[size]" />
      <p :data-size="size" :class="style.splitButtonLabel">{{ label }}</p>
    </button>
    <div :class="style.splitButtonDivider" :data-appearance="appearance" :data-disabled="disabled" />
    <Dropdown v-model:is-open="isMenuOpen" v-bind="menuPlacement">
      <template #trigger>
        <component :is="badgeProps ? Badge : PassThrough" v-bind="badgeProps">
          <button
            type="button"
            aria-haspopup="menu"
            :aria-expanded="isMenuOpen"
            :aria-label="ariaLabelRight"
            :class="style.splitButtonRight"
            :data-active="isMenuOpen"
            :data-compact-spacing="compactSpacing"
            :data-appearance="appearance"
            :data-size="size"
            :disabled="disabled"
            @click="isMenuOpen = true"
            @keydown="handleMenuKeyDown"
          >
            <div :class="style.splitButtonRightIconContainer">
              <Icon name="arrow-chevron-down" :size="splitButtonRightIconSize[size]" />
            </div>
          </button>
        </component>
      </template>
      <DropdownItem
        v-for="option in options"
        :id="option.id"
        :key="option.id"
        :label="option.label"
        :disabled="option.disabled"
        :left-icon="option.icon"
        :show-badge="option.showBadge"
        :badge-content="option.badgeContent"
        :badge-count="option.badgeCount"
        :badge-icon="option.badgeIcon"
        :badge-type="option.badgeType"
        @click="option.onClick?.($event)"
      />
    </Dropdown>
  </div>
</template>

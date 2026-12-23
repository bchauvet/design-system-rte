<script setup lang="ts">
import type { ButtonType } from "@design-system-rte/core/components/button/button.interface";
import { resolveIconButtonStyle } from "@design-system-rte/core/components/button/common/button-style.utils";
import { ButtonIconSize } from "@design-system-rte/core/components/button/common/common-button.constants";
import type { IconButtonProps as CoreIconButtonProps } from "@design-system-rte/core/components/button/icon-button/icon-button.interface";
import { computed, useTemplateRef, watchEffect } from "vue";

import Badge from "../badge/Badge.vue";
import { getButtonBadgeProps, PassThrough } from "../button/button-badge";
import Icon from "../icon/Icon.vue";
import { isValidIconName } from "../icon/IconMap";

import style from "./IconButton.module.scss";

// showBadge and badgeSize have no effect on the React button either.
interface IconButtonProps extends Omit<CoreIconButtonProps, "showBadge" | "badgeSize"> {
  type?: ButtonType;
}

defineOptions({ inheritAttrs: false });

const {
  name,
  size = "m",
  appearance,
  hierarchy,
  isCritical,
  isReversed,
  iconAppearance,
  compactSpacing,
  disabled,
  type = "button",
  badgeContent,
  badgeCount,
  badgeType,
  badgeIcon,
} = defineProps<IconButtonProps>();

const emit = defineEmits<{ click: [event: MouseEvent] }>();

const element = useTemplateRef<HTMLButtonElement>("element");
defineExpose({ element });

const resolvedStyle = computed(() =>
  resolveIconButtonStyle({ appearance, hierarchy, isCritical, isReversed, iconAppearance }),
);
const badgeProps = computed(() =>
  getButtonBadgeProps({ badgeContent, badgeCount, badgeIcon, badgeType }, { buttonSize: size, badgeSize: size }),
);

watchEffect(() => {
  if (!isValidIconName(name)) {
    console.warn(`IconButton: Invalid icon name "${name}". Please use a valid icon key.`);
  }
});
</script>

<template>
  <component :is="badgeProps ? Badge : PassThrough" v-if="isValidIconName(name)" v-bind="badgeProps">
    <button
      ref="element"
      :type="type"
      :disabled="disabled"
      :class="style['icon-button']"
      :data-size="size"
      :data-compact-spacing="compactSpacing"
      :data-appearance="resolvedStyle.appearance"
      :data-hierarchy="resolvedStyle.hierarchy"
      :data-critical="resolvedStyle.isCritical || undefined"
      :data-reversed="resolvedStyle.isReversed || undefined"
      v-bind="$attrs"
      @click="emit('click', $event)"
    >
      <Icon :name="name" :appearance="resolvedStyle.iconAppearance" :size="ButtonIconSize[size]" />
    </button>
  </component>
</template>

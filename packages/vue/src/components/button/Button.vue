<script setup lang="ts">
import type {
  ButtonProps as CoreButtonProps,
  ButtonType,
} from "@design-system-rte/core/components/button/button.interface";
import { resolveButtonStyle } from "@design-system-rte/core/components/button/common/button-style.utils";
import {
  ButtonBadgeSizeMapping,
  ButtonIconSize,
} from "@design-system-rte/core/components/button/common/common-button.constants";
import { computed, useTemplateRef, type FunctionalComponent } from "vue";

import Badge from "../badge/Badge.vue";
import Icon from "../icon/Icon.vue";

import style from "./Button.module.scss";

// showBadge and badgeSize have no effect on the React button either.
interface ButtonProps extends Omit<CoreButtonProps, "showBadge" | "badgeSize"> {
  type?: ButtonType;
}

defineOptions({ inheritAttrs: false });

const {
  size = "m",
  label,
  appearance,
  hierarchy,
  isCritical,
  isReversed,
  disabled,
  type = "button",
  badgeContent,
  badgeCount,
  badgeType,
  badgeIcon,
  iconPosition = "left",
  icon,
  iconAppearance,
} = defineProps<ButtonProps>();

const emit = defineEmits<{ click: [event: MouseEvent] }>();

const element = useTemplateRef<HTMLButtonElement>("element");
defineExpose({ element });

const PassThrough: FunctionalComponent = (_, { slots }) => slots.default?.();

const resolvedStyle = computed(() => resolveButtonStyle({ appearance, hierarchy, isCritical, isReversed }));

const badgeProps = computed(() => {
  const hasCount = badgeContent === "number" && !!badgeCount && badgeCount > 0;
  const hasIcon = badgeContent === "icon" && !!badgeIcon;
  if (!hasCount && !hasIcon) {
    return null;
  }

  return {
    badgeType,
    size: ButtonBadgeSizeMapping[size],
    content: size === "s" ? "empty" : badgeContent,
    count: badgeCount,
    icon: badgeIcon,
  };
});
</script>

<template>
  <component :is="badgeProps ? Badge : PassThrough" v-bind="badgeProps">
    <button
      ref="element"
      :type="type"
      :disabled="disabled"
      :class="style.button"
      :data-size="size"
      :data-appearance="resolvedStyle.appearance"
      :data-hierarchy="resolvedStyle.hierarchy"
      :data-critical="String(resolvedStyle.isCritical)"
      :data-reversed="String(resolvedStyle.isReversed)"
      v-bind="$attrs"
      @click="emit('click', $event)"
    >
      <Icon
        v-if="icon && iconPosition === 'left'"
        :name="icon"
        :size="ButtonIconSize[size]"
        :class="style.icon"
        :appearance="iconAppearance"
      />
      <span :data-size="size" :class="style.label">{{ label }}</span>
      <Icon
        v-if="icon && iconPosition === 'right'"
        :name="icon"
        :size="ButtonIconSize[size]"
        :class="style.icon"
        :appearance="iconAppearance"
      />
    </button>
  </component>
</template>

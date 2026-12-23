<script setup lang="ts">
import {
  IconSizeMap,
  StatusIndicatorIconMap,
  StatusIndicatorSizeMap,
} from "@design-system-rte/core/components/avatar/avatar.constants";
import type {
  AvatarColorType,
  AvatarLayout,
  AvatarSize,
  AvatarStatus,
  AvatarType,
} from "@design-system-rte/core/components/avatar/avatar.interface";
import {
  computeBackgroundColor,
  computeIconColor,
  computeMaskImage,
} from "@design-system-rte/core/components/avatar/avatar.utils";
import type { DecorativeColor } from "@design-system-rte/core/components/common/common-types";
import { computed, watchEffect } from "vue";

import Icon from "../icon/Icon.vue";

import style from "./Avatar.module.scss";

// Same props as AvatarProps in the core package. The Vue compiler rejects that interface because
// of its computed key, ["aria-label"].
interface AvatarProps {
  id?: string;
  type?: AvatarType;
  size?: AvatarSize;
  status?: AvatarStatus;
  layout?: AvatarLayout;
  initials?: string;
  imgSrc?: string;
  alt?: string;
  colorType?: AvatarColorType;
  decorativeColor?: DecorativeColor;
  ariaLabel?: string;
  /** Set by `@click`. Declared as a prop so that the avatar knows whether it is listened to. */
  onClick?: () => void;
}

const {
  id,
  type = "user",
  size = 32,
  status,
  layout = "image",
  initials,
  imgSrc,
  alt,
  colorType = "neutral",
  decorativeColor,
  ariaLabel = "Avatar button",
  onClick,
} = defineProps<AvatarProps>();

const emit = defineEmits<{ click: [] }>();

const configurationWarning = computed(() => {
  if (layout === "initials" && (!initials || initials.length > 2)) {
    return "Avatar with 'initials' layout requires 'initials' prop to be provided with 1 or 2 characters maximum.";
  }
  if (layout === "image" && !imgSrc) {
    return "Avatar with 'image' layout (default) requires 'imgSrc' prop to be provided.";
  }
  return undefined;
});

watchEffect(() => {
  if (configurationWarning.value) {
    console.warn(configurationWarning.value);
  }
});

const containerAttrs = computed(() =>
  onClick
    ? { type: "button", "data-avatar-type": type, "data-size": size, "aria-label": ariaLabel }
    : { "aria-hidden": true },
);
const statusSize = computed(() => `${StatusIndicatorSizeMap[size]}px`);

function handleClick() {
  if (onClick) {
    emit("click");
  }
}
</script>

<template>
  <component
    :is="onClick ? 'button' : 'div'"
    v-if="!configurationWarning"
    :id="id"
    v-bind="containerAttrs"
    :class="[style['avatar-container'], { [style['avatar-button']]: onClick }]"
    :style="{ width: `${size}px`, height: `${size}px` }"
    @click="handleClick"
  >
    <div
      :class="style.avatar"
      :data-size="size"
      :data-avatar-type="type"
      :data-color="colorType"
      :style="{
        backgroundColor: computeBackgroundColor(layout, colorType, decorativeColor),
        maskImage: computeMaskImage(size, !!status),
      }"
    >
      <span v-if="layout === 'initials'" :class="style.initials" :data-size="size">{{ initials }}</span>
      <Icon
        v-else-if="layout === 'icon'"
        :name="type === 'user' ? 'user' : 'company'"
        :size="IconSizeMap[size]"
        :color="computeIconColor(colorType)"
      />
      <img v-else :src="imgSrc" :alt="alt" :class="style['avatar-image']" />
    </div>
    <img
      v-if="status"
      :src="StatusIndicatorIconMap[status]"
      :alt="`Avatar indicator with status ${status}`"
      :class="style['status-indicator']"
      :style="{ width: statusSize, height: statusSize }"
    />
  </component>
</template>

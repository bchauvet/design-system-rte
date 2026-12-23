<script setup lang="ts">
import {
  bannerTypeLabel,
  CloseButtonAriaLabel,
  iconTypeMap,
} from "@design-system-rte/core/components/banner/banner.constant";
import type {
  BannerProps as CoreBannerProps,
  BannerType,
} from "@design-system-rte/core/components/banner/banner.interface";
import { IconSize } from "@design-system-rte/core/components/icon/icon.constants";
import { useId, useTemplateRef, watch } from "vue";

import { useAnimatedMount } from "../../composables/useAnimatedMount";
import Button from "../button/Button.vue";
import Icon from "../icon/Icon.vue";
import iconButtonStyle from "../iconButton/IconButton.module.scss";

import style from "./Banner.module.scss";

interface BannerProps extends Omit<CoreBannerProps, "type" | "isOpen" | "onClose" | "actionCallback"> {
  type?: BannerType;
}

const { type = "info", position = "push" } = defineProps<BannerProps>();

const isOpen = defineModel<boolean>("isOpen", { default: true });

const emit = defineEmits<{
  close: [];
  action: [];
}>();

const { shouldRender, isAnimating } = useAnimatedMount(() => isOpen.value, 200);

const titleId = `banner-title-${useId()}`;
const messageId = `banner-message-${useId()}`;

const banner = useTemplateRef<HTMLElement>("banner");
watch(
  [banner, () => type],
  () => {
    if (type === "error") {
      banner.value?.focus();
    }
  },
  { flush: "post" },
);

function close() {
  isOpen.value = false;
  emit("close");
}
</script>

<template>
  <section
    v-if="shouldRender"
    ref="banner"
    :role="type === 'error' ? 'alert' : 'status'"
    :class="style['rte-banner']"
    :aria-labelledby="title ? titleId : undefined"
    :aria-describedby="message ? messageId : undefined"
    :data-type="type"
    :data-position="position"
    :data-compact="isCompact || undefined"
    :data-open="isAnimating || undefined"
    tabindex="-1"
  >
    <div :class="style['rte-banner-icon']">
      <Icon :name="iconTypeMap[type]" :size="32" />
    </div>
    <div :class="style['rte-banner-content']">
      <span v-if="title" :id="titleId" :class="style['rte-banner-title']">
        <span :class="style['rte-sr-only']">{{ bannerTypeLabel[type] }} </span>{{ title }}
      </span>
      <div v-if="message" :id="messageId" :class="style['rte-banner-message']">
        <span>{{ message }}</span>
      </div>
    </div>
    <Button
      v-if="actionLabel"
      :label="actionLabel"
      hierarchy="text"
      :size="isCompact ? 's' : 'm'"
      @click="emit('action')"
    />
    <button
      v-if="closable || position === 'overlay'"
      type="button"
      :class="[iconButtonStyle['icon-button'], style['rte-banner-close-button']]"
      data-size="m"
      data-variant="neutral"
      data-compact-spacing="true"
      :aria-label="CloseButtonAriaLabel"
      @click="close"
    >
      <Icon name="close" :size="IconSize.m" />
    </button>
  </section>
</template>

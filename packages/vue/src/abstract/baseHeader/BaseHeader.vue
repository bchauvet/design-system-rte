<script setup lang="ts">
import { IconSize } from "@design-system-rte/core/components/icon/icon.constants";

import Divider from "../../components/divider/Divider.vue";
import Icon from "../../components/icon/Icon.vue";
import IconButton from "../../components/iconButton/IconButton.vue";

import style from "./BaseHeader.module.scss";

const { isClosable = true } = defineProps<{
  titleId: string;
  title: string;
  icon?: string;
  iconAppearance?: "outlined" | "filled";
  isClosable?: boolean;
}>();

const emit = defineEmits<{ close: [] }>();

const closeButtonStyle = { padding: 0, height: "24px", width: "24px", borderRadius: "4px" };
</script>

<template>
  <div :class="style['base-header']">
    <div :class="style['base-header-text']">
      <Icon v-if="icon" :name="icon" :size="IconSize.xl" :appearance="iconAppearance" />
      <h2 :id="titleId" :class="style['base-header-title']">{{ title }}</h2>
      <IconButton
        v-if="isClosable"
        data-testid="modal-close-button"
        name="close"
        size="l"
        appearance="neutral"
        hierarchy="transparent"
        aria-label="Fermer"
        :style="closeButtonStyle"
        @click="emit('close')"
      />
    </div>
    <Divider />
  </div>
</template>

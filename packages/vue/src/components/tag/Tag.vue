<script setup lang="ts">
import { TAG_ERROR_NO_LABEL } from "@design-system-rte/core/components/tag/tag.constants";
import type { TagProps, TagStatus } from "@design-system-rte/core/components/tag/tag.interface";
import { computed, watchEffect } from "vue";

import Icon from "../icon/Icon.vue";
import { isValidIconName } from "../icon/IconMap";

import style from "./Tag.module.scss";

const STATUS_ICONS: Record<TagStatus, string> = {
  success: "check-circle",
  information: "info",
  warning: "warning",
  alert: "dangerous",
};

const { tagType = "status", status = "success", color, compactSpacing, label, iconName } = defineProps<TagProps>();

const icon = computed(() => (tagType === "status" ? (STATUS_ICONS[status] ?? iconName) : iconName));
const hasValidIcon = computed(() => !icon.value || isValidIconName(icon.value));

watchEffect(() => {
  if (!hasValidIcon.value) {
    console.warn(`Tag: Invalid icon name "${icon.value}". Please use a valid icon key.`);
  } else if (!label) {
    console.error(TAG_ERROR_NO_LABEL);
  }
});
</script>

<template>
  <div
    v-if="hasValidIcon && label"
    :class="style.tag"
    :data-tag-type="tagType"
    :data-status="status"
    :data-color="color"
    :data-compact-spacing="compactSpacing"
  >
    <Icon v-if="icon" :name="icon" :size="16" />
    <span :class="style['tag-label']">{{ label }}</span>
  </div>
</template>

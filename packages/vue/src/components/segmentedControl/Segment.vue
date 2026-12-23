<script setup lang="ts">
import { shouldDisplayBadge } from "@design-system-rte/core/components/badge/badge.utils";
import type { SegmentProps as CoreSegmentProps } from "@design-system-rte/core/components/segmented-control/segmented-control.interface";
import { getSegmentAriaLabel } from "@design-system-rte/core/components/utils/accessibility.utils";
import { computed } from "vue";

import Badge from "../badge/Badge.vue";
import Icon from "../icon/Icon.vue";

import style from "./SegmentedControl.module.scss";

interface SegmentProps extends CoreSegmentProps {
  tabIndex: 0 | -1;
}

const { id, ariaLabel, labelText, icon, showBadge, badgeCount, badgeContent, badgeIcon, isCompact } =
  defineProps<SegmentProps>();

const emit = defineEmits<{
  click: [];
  focus: [];
}>();

const iconSize = computed(() => (isCompact ? 20 : 24));
const hasBadge = computed(() => shouldDisplayBadge({ showBadge: !!showBadge, badgeContent, badgeCount, badgeIcon }));
const resolvedAriaLabel = computed(() =>
  getSegmentAriaLabel({ id, ariaLabel, labelText, icon, showBadge, badgeCount, badgeContent, badgeIcon }),
);
</script>

<template>
  <div
    :class="style['segment-container']"
    :data-position="position"
    :data-appearance="appearance"
    :data-compact-spacing="isCompact"
  >
    <div
      :id="id"
      role="radio"
      :aria-checked="isSelected"
      :aria-label="resolvedAriaLabel"
      :class="style.segment"
      :data-segment-type="icon ? 'icon' : 'label'"
      :data-selected="isSelected"
      :data-compact-spacing="isCompact"
      :tabindex="tabIndex"
      @click="emit('click')"
      @focus="emit('focus')"
    >
      <Icon
        v-if="isSelected"
        name="check-small"
        appearance="filled"
        :size="iconSize"
        :class="style['selected-icon']"
        :data-compact-spacing="isCompact"
      />
      <div :class="style['segment-content']">
        <Icon v-if="icon" :name="icon" :appearance="isSelected ? 'filled' : 'outlined'" :size="iconSize" />
        <span v-else :class="style['segment-label']">{{ labelText }}</span>
      </div>
      <Badge
        v-if="hasBadge"
        :count="badgeCount"
        :content="badgeContent"
        :icon="badgeIcon"
        :badge-type="badgeType"
        :size="badgeSize"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ASSISTIVE_TEXT_ICON_SIZE } from "@design-system-rte/core/components/assistive-text/assistive-text.constants";
import type { AssistiveTextProps } from "@design-system-rte/core/components/assistive-text/assistive-text.interface";
import { getIconNameFromAppearance } from "@design-system-rte/core/components/assistive-text/assistive-text.utils";
import { computed } from "vue";

import Icon from "../icon/Icon.vue";
import Link from "../link/Link.vue";

import style from "./AssistiveText.module.scss";

const { appearance, width } = defineProps<AssistiveTextProps>();

const icon = computed(() => getIconNameFromAppearance(appearance));
</script>

<template>
  <div
    :class="style['assistive-text']"
    :data-appearance="appearance"
    :style="{ width: width === undefined ? undefined : `${width}px` }"
    :data-compact="isCompact"
    :data-disabled="isDisabled"
  >
    <Icon
      v-if="showIcon && icon"
      :name="icon"
      appearance="outlined"
      :class="style[`assistive-icon-${appearance}`]"
      :size="ASSISTIVE_TEXT_ICON_SIZE"
    />
    <Link v-if="appearance === 'link'" :id="id" :label="label" :href="href" external-link />
    <span v-else :id="id">{{ label }}</span>
  </div>
</template>

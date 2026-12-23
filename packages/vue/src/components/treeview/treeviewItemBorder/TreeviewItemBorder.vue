<script setup lang="ts">
import type { TreeviewBorderType } from "@design-system-rte/core/components/treeview/treeview-item.interface";
import {
  TREEVIEW_BORDER_SVG_MAP,
  TREEVIEW_BORDER_SVG_MAP_COMPACT,
} from "@design-system-rte/core/components/treeview/treeview.constants";
import { computed } from "vue";

import style from "./TreeviewItemBorder.module.scss";

const { isCompact, borderType } = defineProps<{ isCompact: boolean; borderType: TreeviewBorderType }>();

const svg = computed(() => (isCompact ? TREEVIEW_BORDER_SVG_MAP_COMPACT : TREEVIEW_BORDER_SVG_MAP)[borderType]);
</script>

<template>
  <div :class="style['rte-treeview-item-border-container']" :data-is-compact="isCompact">
    <svg
      :class="style['rte-treeview-item-border']"
      fill="none"
      aria-hidden="true"
      :width="svg.width"
      :height="svg.height"
      :viewBox="svg.viewBox"
    >
      <template v-for="(element, index) in svg.elements" :key="index">
        <path v-if="element.kind === 'path'" :class="style['rte-treeview-item-border-path']" :d="element.d" />
        <line
          v-else
          :class="style['rte-treeview-item-border-path']"
          :x1="element.x1"
          :y1="element.y1"
          :x2="element.x2"
          :y2="element.y2"
        />
      </template>
    </svg>
  </div>
</template>

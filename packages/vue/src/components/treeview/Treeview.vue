<script setup lang="ts">
import type { TreeviewOpenChangeEvent } from "@design-system-rte/core/components/treeview/treeview-item.interface";
import type { TreeviewProps as CoreTreeviewProps } from "@design-system-rte/core/components/treeview/treeview.interface";
import {
  computeCheckedIdsAfterToggle,
  findFocusedPosition,
  getNextFocusTarget,
  getNodeAtPath,
  getTreeviewItemKey,
  getVisibleFocusableRows,
  isTreeitemDisabled,
  isTreeviewFocusable,
  parsePathString,
  resetMovingTabIndex,
  setMovingTabindex,
} from "@design-system-rte/core/components/treeview/treeview.utils";
import {
  ARROW_DOWN_KEY,
  ARROW_LEFT_KEY,
  ARROW_RIGHT_KEY,
  ARROW_UP_KEY,
} from "@design-system-rte/core/constants/keyboard/keyboard.constants";
import { computed, useTemplateRef, watch } from "vue";

import { provideTreeviewContext } from "./treeview-context";
import style from "./Treeview.module.scss";
import TreeviewItem from "./treeviewItem/TreeviewItem.vue";

type TreeviewCallback = "onSelectionChange" | "onCheckedIdsChange";

const { items, isCompact, selectedPath, hasCheckbox } =
  defineProps<Omit<CoreTreeviewProps, "selectedId" | TreeviewCallback>>();

const selectedId = defineModel<string>("selectedId");
const checkedIds = defineModel<string[]>("checkedIds", { default: () => [] });

const emit = defineEmits<{ openChange: [event: TreeviewOpenChangeEvent] }>();

watch(
  [() => selectedPath, () => items],
  () => {
    if (selectedPath && !selectedId.value) {
      const item = getNodeAtPath(items, parsePathString(selectedPath));
      selectedId.value = item && getTreeviewItemKey(item);
    }
  },
  { immediate: true },
);

const checkedIdSet = computed<ReadonlySet<string>>(() => new Set(checkedIds.value));

provideTreeviewContext({
  isCompact: () => !!isCompact,
  selectedId: () => selectedId.value,
  checkedIds: () => checkedIdSet.value,
  select: (id) => {
    selectedId.value = id;
  },
  toggleChecked: (item) => {
    checkedIds.value = Array.from(computeCheckedIdsAfterToggle(checkedIdSet.value, item, items));
  },
  changeOpen: (id, open) => emit("openChange", { id, open }),
});

// The tree is a single stop for the Tab key. The arrow keys move the focus inside.
const tree = useTemplateRef<HTMLUListElement>("tree");
watch(
  [tree, () => items],
  ([element]) => {
    if (element && !element.contains(document.activeElement)) {
      resetMovingTabIndex(element);
    }
  },
  { flush: "post", deep: 1 },
);

const ARROW_DIRECTIONS: Record<string, { step: 1 | -1; isVertical: boolean }> = {
  [ARROW_UP_KEY]: { step: -1, isVertical: true },
  [ARROW_DOWN_KEY]: { step: 1, isVertical: true },
  [ARROW_LEFT_KEY]: { step: -1, isVertical: false },
  [ARROW_RIGHT_KEY]: { step: 1, isVertical: false },
};

function isFocusableTarget(target: EventTarget | null): target is HTMLElement {
  return target instanceof HTMLElement && isTreeviewFocusable(target) && !isTreeitemDisabled(target);
}

function handleKeyDown(event: KeyboardEvent) {
  const direction = ARROW_DIRECTIONS[event.key];
  const hasModifier = event.altKey || event.ctrlKey || event.metaKey;
  if (!direction || hasModifier || !tree.value || !isFocusableTarget(event.target)) {
    return;
  }

  event.preventDefault();
  const rows = getVisibleFocusableRows(tree.value);
  const position = findFocusedPosition(rows, event.target);
  const nextTarget =
    position.rowIndex === -1 ? null : getNextFocusTarget(rows, position, direction.step, direction.isVertical);
  if (nextTarget) {
    rows[nextTarget.rowIndex].focusables[nextTarget.focusableIndex].focus();
  }
}

function handleFocusIn(event: FocusEvent) {
  if (tree.value && isFocusableTarget(event.target)) {
    setMovingTabindex(tree.value, event.target);
  }
}

function handleFocusOut(event: FocusEvent) {
  if (tree.value && !tree.value.contains(event.relatedTarget as Node | null)) {
    resetMovingTabIndex(tree.value);
  }
}
</script>

<template>
  <ul
    :id="id"
    ref="tree"
    :class="style['rte-treeview']"
    role="tree"
    :data-compact="isCompact"
    @keydown="handleKeyDown"
    @focusin="handleFocusIn"
    @focusout="handleFocusOut"
  >
    <TreeviewItem
      v-for="item in items"
      :key="getTreeviewItemKey(item)"
      :item="item"
      :has-checkbox="item.hasCheckbox ?? !!hasCheckbox"
    />
  </ul>
</template>

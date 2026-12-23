<script setup lang="ts">
import type {
  TreeviewBorderType,
  TreeviewItemProps as CoreTreeviewItemProps,
} from "@design-system-rte/core/components/treeview/treeview-item.interface";
import {
  allDescendantsChecked,
  computeConnectorBorderTypes,
  getChildBorderTypes,
  getTreeviewItemKey,
  hasChildren,
  isNodeIndeterminate,
} from "@design-system-rte/core/components/treeview/treeview.utils";
import { ENTER_KEY, SPACE_KEY } from "@design-system-rte/core/constants/keyboard/keyboard.constants";
import { computed, ref, watch } from "vue";

import Badge from "../../badge/Badge.vue";
import Checkbox from "../../checkbox/Checkbox.vue";
import Dropdown from "../../dropdown/Dropdown.vue";
import DropdownItem from "../../dropdown/dropdownItem/DropdownItem.vue";
import Icon from "../../icon/Icon.vue";
import { useTreeviewContext } from "../treeview-context";
import TreeviewItemBorder from "../treeviewItemBorder/TreeviewItemBorder.vue";

import style from "./TreeviewItem.module.scss";

const {
  item,
  hasCheckbox,
  depth = 0,
  borderTypes = [],
} = defineProps<{
  item: CoreTreeviewItemProps;
  hasCheckbox: boolean;
  depth?: number;
  borderTypes?: TreeviewBorderType[];
}>();

const tree = useTreeviewContext();

const itemId = computed(() => getTreeviewItemKey(item));
const isParent = computed(() => hasChildren(item.items));
const isSelected = computed(() => tree.selectedId() === itemId.value);
const connectorBorderTypes = computed(() =>
  computeConnectorBorderTypes({
    depth,
    isCompact: tree.isCompact(),
    resolvedBorderTypes: borderTypes,
    hasChildren: isParent.value,
  }),
);

const isChecked = computed(() =>
  isParent.value ? allDescendantsChecked(item, tree.checkedIds()) : tree.checkedIds().has(itemId.value),
);
const isIndeterminate = computed(() => isNodeIndeterminate(item, tree.checkedIds()));

const isOpen = ref(!!item.isOpen);
watch(
  () => item.isOpen,
  (isNowOpen) => {
    isOpen.value = !!isNowOpen;
  },
);

const isActionMenuOpen = ref(false);

function toggleOpen() {
  isOpen.value = !isOpen.value;
  tree.changeOpen(itemId.value, isOpen.value);
}

function toggleChecked() {
  if (!item.disabled) {
    tree.toggleChecked(item);
  }
}

function select() {
  if (!item.disabled) {
    tree.select(itemId.value);
  }
}

function handleActivationKey(event: KeyboardEvent, activate: () => void) {
  if (event.key === SPACE_KEY || event.key === ENTER_KEY) {
    event.preventDefault();
    activate();
  }
}
</script>

<template>
  <!-- The treeview-item classes are used by the keyboard navigation of the core package. -->
  <li
    :class="[style['rte-treeview-item'], 'treeview-item']"
    role="treeitem"
    :aria-label="item.labelText"
    :aria-disabled="item.disabled || undefined"
    :aria-expanded="isParent ? isOpen : undefined"
    :aria-selected="isSelected"
    :aria-level="depth + 1"
    :data-item-id="itemId"
    :data-disabled="item.disabled"
    :data-has-children="isParent"
    :data-is-expanded="isOpen && isParent"
    :data-is-compact="tree.isCompact()"
    :data-root-depth="depth === 0"
    :data-is-selected="isSelected"
    :data-depth="depth"
    :data-has-checked-items="tree.checkedIds().size > 0"
  >
    <div :class="style['rte-treeview-item-row']">
      <div
        v-if="hasCheckbox"
        :class="style['rte-treeview-item-checkbox']"
        role="checkbox"
        data-treeview-focusable="checkbox"
        :aria-checked="isIndeterminate ? 'mixed' : isChecked"
        :aria-disabled="item.disabled || undefined"
        :aria-label="item.labelText"
        tabindex="-1"
        @keydown="handleActivationKey($event, toggleChecked)"
      >
        <Checkbox
          aria-hidden="true"
          tabindex="-1"
          :is-disabled="item.disabled"
          :checked="isChecked"
          :indeterminate="isIndeterminate"
          @update:checked="toggleChecked"
        />
      </div>
      <div :class="style['rte-treeview-item-borders-container']">
        <TreeviewItemBorder
          v-for="(borderType, index) in connectorBorderTypes"
          :key="index"
          :is-compact="tree.isCompact()"
          :border-type="borderType"
        />
        <button
          v-if="isParent"
          type="button"
          :class="[style['rte-treeview-item-chevron'], { [style['rte-treeview-item-chevron-open']]: isOpen }]"
          :aria-label="`${isOpen ? 'Fermer' : 'Ouvrir'} les enfants de ${item.labelText}`"
          :disabled="item.disabled"
          tabindex="-1"
          data-treeview-focusable="chevron"
          @click="toggleOpen"
        >
          <Icon :name="isOpen ? 'arrow-chevron-down' : 'arrow-chevron-right'" :size="16" />
        </button>
      </div>
      <div :class="style['rte-treeview-item-content-wrapper']">
        <div :class="style['rte-treeview-item-main-content']" @click="select">
          <Icon
            v-if="item.icon && !tree.isCompact()"
            :name="item.icon"
            :class="style['rte-treeview-item-icon']"
            :size="16"
          />
          <div
            :class="[
              style['rte-treeview-item-content'],
              { [style['rte-treeview-item-content-compact']]: tree.isCompact() },
            ]"
            data-treeview-focusable="content"
            tabindex="-1"
            @keydown="handleActivationKey($event, select)"
          >
            <span :class="style['rte-treeview-item-label']">{{ item.labelText }}</span>
          </div>
          <Badge v-if="item.hasBadge" badge-type="indicator" content="empty" size="s" />
          <template v-if="item.actionIcon">
            <div v-if="item.actionMenuItems" :class="style['rte-treeview-item-action']" @click.stop>
              <Dropdown v-model:is-open="isActionMenuOpen">
                <template #trigger>
                  <button
                    type="button"
                    :class="style['rte-treeview-item-action-button']"
                    data-treeview-focusable="action"
                    tabindex="-1"
                    :aria-label="`Actions pour ${item.labelText}`"
                    aria-haspopup="menu"
                    :aria-expanded="isActionMenuOpen"
                    :disabled="item.disabled"
                    @click="isActionMenuOpen = true"
                  >
                    <Icon :name="item.actionIcon" :size="16" />
                  </button>
                </template>
                <DropdownItem
                  v-for="(action, index) in item.actionMenuItems"
                  :key="action.id ?? index"
                  :label="action.label"
                  :left-icon="action.leftIcon"
                  :has-separator="action.hasSeparator"
                  :disabled="action.disabled"
                  @click="action.onClick?.()"
                />
              </Dropdown>
            </div>
            <button
              v-else
              type="button"
              :class="style['rte-treeview-item-action-button']"
              data-treeview-focusable="action"
              tabindex="-1"
              :aria-label="`Actions pour ${item.labelText}`"
              :disabled="item.disabled"
              @click.stop="item.onActionIconClick?.(itemId)"
            >
              <Icon :name="item.actionIcon" :size="16" />
            </button>
          </template>
        </div>
      </div>
    </div>
    <div
      v-if="item.items && isParent"
      :class="[
        style['rte-treeview-item-children'],
        'treeview-item-children',
        { [style['rte-treeview-item-children-open']]: isOpen, 'treeview-item-children-open': isOpen },
      ]"
    >
      <ul :class="style['rte-treeview-item-children-list']" role="group">
        <TreeviewItem
          v-for="(child, index) in item.items"
          :key="getTreeviewItemKey(child)"
          :item="child"
          :has-checkbox="child.hasCheckbox ?? hasCheckbox"
          :depth="depth + 1"
          :border-types="getChildBorderTypes(borderTypes, index === item.items.length - 1)"
        />
      </ul>
    </div>
  </li>
</template>

<script setup lang="ts">
import type { CheckboxGroupProps } from "@design-system-rte/core/components/checkbox-group/checkbox-group.interface";
import { useId } from "vue";

import Checkbox from "../checkbox/Checkbox.vue";

import style from "./CheckboxGroup.module.scss";

const { items, direction = "vertical", showItemsLabel = true } = defineProps<CheckboxGroupProps>();

/** Labels of the checked items, in the order of the items. */
const checkedItems = defineModel<string[]>({ default: () => [] });

const groupId = `checkbox-group-${useId()}`;
const errorMessageId = `${groupId}-error`;

function setChecked(item: string, isChecked: boolean) {
  checkedItems.value = items.filter((candidate) =>
    candidate === item ? isChecked : checkedItems.value.includes(candidate),
  );
}
</script>

<template>
  <fieldset
    v-if="!(disabled && error)"
    :class="style.checkboxGroupContainer"
    :disabled="disabled"
    :aria-describedby="error && errorMessage ? errorMessageId : undefined"
  >
    <legend
      v-if="groupTitle"
      :class="style.groupTitle"
      :data-visible="showGroupTitle"
      :data-error="error"
      :data-disabled="disabled"
      :data-read-only="readOnly"
    >
      {{ groupTitle }}
    </legend>
    <div :class="style.checkboxGroupSubheader" :data-error="error" :data-disabled="disabled" :data-read-only="readOnly">
      <p v-if="groupHelpText && showHelpText" :class="style.groupHelpText">{{ groupHelpText }}</p>
      <p v-if="errorMessage && error" :id="errorMessageId" :class="style.errorMessage">{{ errorMessage }}</p>
    </div>
    <div :class="style.checkboxGroup" :data-direction="direction">
      <Checkbox
        v-for="(item, index) in items"
        :id="`${groupId}-${index}`"
        :key="`${item}-${index}`"
        :label-text="showItemsLabel ? item : undefined"
        :aria-label="showItemsLabel ? undefined : item"
        :checked="checkedItems.includes(item)"
        :is-disabled="disabled"
        :is-error="error"
        :is-read-only="readOnly"
        @update:checked="setChecked(item, !!$event)"
      />
    </div>
  </fieldset>
</template>

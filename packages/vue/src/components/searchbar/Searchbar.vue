<script setup lang="ts">
import {
  APPEARANCE_CONFIG,
  SEARCHBAR_BORDER_RADIUS,
  SEARCHBAR_BUTTON_HEIGHT_COMPACT,
  SEARCHBAR_BUTTON_WIDTH,
  SEARCHBAR_PADDING_LEFT,
} from "@design-system-rte/core/components/searchbar/searchbar.constants";
import type { SearchBarProps as CoreSearchBarProps } from "@design-system-rte/core/components/searchbar/searchbar.interface";
import { computed, ref, useTemplateRef } from "vue";

import { useContainerAttrs } from "../../composables/useContainerAttrs";
import IconButton from "../iconButton/IconButton.vue";
import BaseTextInput from "../textInput/baseTextInput/BaseTextInput.vue";

import style from "./Searchbar.module.scss";

interface SearchbarProps extends Omit<CoreSearchBarProps, "value"> {
  width?: string;
}

defineOptions({ inheritAttrs: false });

const {
  label = "Rechercher",
  showResetButton = true,
  appearance = "primary",
  compactSpacing,
} = defineProps<SearchbarProps>();

const value = defineModel<string>("value");

const emit = defineEmits<{
  search: [value: string];
  clear: [];
}>();

const { containerAttrs, inputAttrs } = useContainerAttrs();

const baseTextInput = useTemplateRef("baseTextInput");
defineExpose({ element: computed(() => baseTextInput.value?.element ?? null) });

const appearanceConfig = computed(() => APPEARANCE_CONFIG[appearance]);
const inputStyle = computed(() =>
  appearanceConfig.value.showLeftIcon ? undefined : { paddingLeft: SEARCHBAR_PADDING_LEFT },
);
const searchButtonStyle = computed(() => ({
  width: SEARCHBAR_BUTTON_WIDTH,
  borderRadius: `0 ${SEARCHBAR_BORDER_RADIUS} ${SEARCHBAR_BORDER_RADIUS} 0`,
  height: compactSpacing ? SEARCHBAR_BUTTON_HEIGHT_COMPACT : undefined,
}));

const hasFocusWithin = ref(false);
function handleFocusOut(event: FocusEvent) {
  const isLeaving = !(event.currentTarget as HTMLElement).contains(event.relatedTarget as Node | null);
  if (isLeaving) {
    hasFocusWithin.value = false;
  }
}
</script>

<template>
  <div
    v-bind="containerAttrs"
    :class="style.searchbarContainer"
    role="search"
    :data-appearance="appearance"
    :data-compact-spacing="compactSpacing"
  >
    <div
      :class="style.textInputWrapper"
      :data-disabled="disabled"
      :data-compact-spacing="compactSpacing"
      @focusin="hasFocusWithin = true"
      @focusout="handleFocusOut"
    >
      <BaseTextInput
        :id="id"
        ref="baseTextInput"
        v-model:value="value"
        :aria-label="label"
        v-bind="inputAttrs"
        :width="width"
        :disabled="disabled"
        :placeholder="disabled ? 'Recherche indisponible' : label"
        :left-icon="appearanceConfig.showLeftIcon ? 'search' : undefined"
        :right-icon-action="showResetButton ? 'clean' : undefined"
        :assistive-text-label="assistiveText"
        :compact-spacing="compactSpacing"
        :input-style="inputStyle"
        :highlighted="hasFocusWithin"
        @right-icon-click="emit('clear')"
        @enter-key-down="emit('search', $event)"
      >
        <template v-if="appearanceConfig.showSearchButton" #right>
          <IconButton
            name="search"
            size="m"
            hierarchy="primary"
            icon-appearance="filled"
            :disabled="disabled"
            :aria-label="label"
            :class="style.searchButton"
            :compact-spacing="compactSpacing"
            :style="searchButtonStyle"
            @click="emit('search', value ?? '')"
          />
        </template>
      </BaseTextInput>
    </div>
  </div>
</template>

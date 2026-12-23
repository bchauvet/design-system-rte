<script setup lang="ts">
import {
  CARD_DISABLED_WITHOUT_CLICKABLE_WARNING,
  CARD_MISSING_ACCESSIBLE_NAME_ERROR,
  DEFAULT_CARD_WIDTH,
} from "@design-system-rte/core/components/card/card.constants";
import type { CardProps as CoreCardProps } from "@design-system-rte/core/components/card/card.interface";
import { ENTER_KEY, SPACE_KEY } from "@design-system-rte/core/constants/keyboard/keyboard.constants";
import { logError, logWarn } from "@design-system-rte/core/utils/log-handlers";
import { computed, onMounted, onUpdated, ref, useTemplateRef, watch } from "vue";

import style from "./Card.module.scss";

interface CardProps extends CoreCardProps {
  /** @deprecated Listening to `click` already provides clickable behavior. */
  clickable?: boolean;
  role?: string;
  ariaLabel?: string;
  ariaLabelledby?: string;
  /** Set by `@click`. Declared as a prop so that the card knows whether it is listened to. */
  onClick?: () => void;
}

const {
  width = DEFAULT_CARD_WIDTH,
  height = "auto",
  cardType = "default",
  clickable,
  disabled,
  role,
  ariaLabel,
  ariaLabelledby,
  onClick,
} = defineProps<CardProps>();

const emit = defineEmits<{ click: [] }>();

const cardRef = useTemplateRef<HTMLDivElement>("card");
const hasTextContent = ref(true);

const isClickable = computed(() => !!onClick || clickable);
const isDisabled = computed(() => disabled && isClickable.value);
const hasAccessibleName = computed(() => !!ariaLabel || !!ariaLabelledby || hasTextContent.value);
const shouldRender = computed(() => !isClickable.value || hasAccessibleName.value);

function updateHasTextContent() {
  if (cardRef.value) {
    hasTextContent.value = !!cardRef.value.textContent?.trim();
  }
}
onMounted(updateHasTextContent);
onUpdated(updateHasTextContent);

watch(shouldRender, () => {
  if (!shouldRender.value) {
    logError("Card", CARD_MISSING_ACCESSIBLE_NAME_ERROR);
  }
});

watch(
  () => disabled && !isClickable.value,
  (isDisabledWithoutEffect) => {
    if (isDisabledWithoutEffect) {
      logWarn("Card", CARD_DISABLED_WITHOUT_CLICKABLE_WARNING);
    }
  },
  { immediate: true },
);

function activate() {
  if (isClickable.value && !isDisabled.value) {
    emit("click");
  }
}

// Keys pressed in a field or a button inside the card belong to that element.
function isActivationKey(event: KeyboardEvent): boolean {
  return isClickable.value && event.target === event.currentTarget && [SPACE_KEY, ENTER_KEY].includes(event.key);
}

function handleKeyDown(event: KeyboardEvent) {
  if (isActivationKey(event)) {
    event.preventDefault();
  }
}

function handleKeyUp(event: KeyboardEvent) {
  if (isActivationKey(event)) {
    activate();
  }
}
</script>

<template>
  <div
    v-if="shouldRender"
    ref="card"
    :class="style['rte-card']"
    :style="{ width, height }"
    :data-card-type="cardType"
    :data-clickable="isClickable"
    :data-disabled="isDisabled"
    :aria-disabled="isClickable ? disabled : undefined"
    :tabindex="isClickable && !disabled ? 0 : -1"
    :role="role ?? (isClickable ? 'button' : undefined)"
    :aria-label="ariaLabel"
    :aria-labelledby="ariaLabelledby"
    @click="activate"
    @keydown="handleKeyDown"
    @keyup="handleKeyUp"
  >
    <slot />
  </div>
</template>

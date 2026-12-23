<script setup lang="ts">
import { IconSize, IconTypeMap } from "@design-system-rte/core/components/icon/icon.constants";
import {
  ToastCloseButtonAriaLabel,
  ToastDurationMap,
  ToastStatusMessageMap,
} from "@design-system-rte/core/components/toast/toast.constants";
import type { ToastProps as CoreToastProps } from "@design-system-rte/core/components/toast/toast.interface";
import { ESCAPE_KEY } from "@design-system-rte/core/constants/keyboard/keyboard.constants";
import { logWarn } from "@design-system-rte/core/utils/log-handlers";
import { computed, onBeforeUnmount, ref, useId, watch, watchEffect } from "vue";

import { useAnimatedMount } from "../../composables/useAnimatedMount";
import Button from "../button/Button.vue";
import Icon from "../icon/Icon.vue";
import { isValidIconName } from "../icon/IconMap";
import IconButton from "../iconButton/IconButton.vue";
import Overlay from "../overlay/Overlay.vue";

import style from "./Toast.module.scss";
import { useToastQueue } from "./toastQueue/toast-queue";

defineOptions({ inheritAttrs: false });

const {
  message,
  type = "neutral",
  closable = true,
  placement = "bottom-right",
  isOpen = true,
  autoDismiss,
  actionButtonLabel,
  duration = "medium",
  iconName,
  showLeftIcon = true,
  showActionButton = true,
} = defineProps<Omit<CoreToastProps, "onClose" | "onActionButtonClick">>();

const emit = defineEmits<{
  "update:isOpen": [isOpen: boolean];
  close: [];
  actionButtonClick: [];
}>();

const toastId = useId();
const queue = useToastQueue();

const isDisplayed = computed(() => queue.isFirst(toastId));
const { shouldRender, isAnimating } = useAnimatedMount(() => isDisplayed.value, 300);

const hasActionButton = computed(() => !!actionButtonLabel && showActionButton);
const isAutoDismissed = computed(() => autoDismiss && !hasActionButton.value);
const hasCloseButton = computed(() => closable || hasActionButton.value || !autoDismiss);

const isHovered = ref(false);
const isFocused = ref(false);
let previouslyFocused: EventTarget | null = null;

const displayedPosition = computed(() => placement.split("-")[0]);
const displayedAlignment = computed(() => placement.split("-")[1]);
const displayedIcon = computed(() => {
  if (!showLeftIcon) {
    return undefined;
  }
  if (type !== "neutral") {
    return IconTypeMap[type];
  }
  return iconName && isValidIconName(iconName) ? iconName : undefined;
});

watchEffect(() => {
  if (!closable && hasActionButton.value) {
    logWarn("Toast", "Toast is not closable but has an action button, making it closable by default.");
  }
});

watch(
  [() => isOpen, hasActionButton, () => type],
  ([isNowOpen, hasAction, currentType], [wasOpen]) => {
    // A toast that has closed itself does not come back because its type changes.
    if (isNowOpen && (!wasOpen || queue.has(toastId))) {
      queue.add({ id: toastId, hasActionButton: hasAction, type: currentType });
    } else if (!isNowOpen) {
      hide();
    }
  },
  { immediate: true },
);

watch(
  () => (isDisplayed.value ? `${ToastStatusMessageMap[type]} ${message}` : undefined),
  (announcement, _, onCleanup) => {
    if (announcement) {
      onCleanup(queue.announce(announcement));
    }
  },
  { immediate: true },
);

// The delay starts again when neither the pointer nor the focus is in the toast.
watch(
  [() => isAutoDismissed.value && isDisplayed.value && !isHovered.value && !isFocused.value, () => duration],
  ([isRunning], _, onCleanup) => {
    if (isRunning) {
      const timeoutId = setTimeout(close, ToastDurationMap[duration]);
      onCleanup(() => clearTimeout(timeoutId));
    }
  },
  { immediate: true },
);

watch(isDisplayed, (isNowDisplayed) => {
  if (!isNowDisplayed) {
    restorePreviousFocus();
    isHovered.value = false;
  }
});

function restorePreviousFocus() {
  const elementToFocus = previouslyFocused;
  previouslyFocused = null;
  if (elementToFocus instanceof HTMLElement) {
    elementToFocus.focus();
  }
}

function hide() {
  restorePreviousFocus();
  queue.remove(toastId);
}

// The focus is restored first, so that the parent can move it elsewhere.
function close() {
  // Already closing: the button remains visible during the animation.
  if (!isDisplayed.value) {
    return;
  }
  hide();
  emit("update:isOpen", false);
  emit("close");
}

function handleFocusIn(event: FocusEvent) {
  isFocused.value = true;
  previouslyFocused ??= event.relatedTarget;
}

function handleFocusOut(event: FocusEvent) {
  const toast = event.currentTarget as HTMLElement;
  if (event.relatedTarget && toast.contains(event.relatedTarget as Node)) {
    return;
  }
  isFocused.value = false;
  previouslyFocused = null;
}

function handleKeyDown(event: KeyboardEvent) {
  if (event.key === ESCAPE_KEY && closable) {
    event.stopPropagation();
    close();
  }
}

onBeforeUnmount(hide);
</script>

<template>
  <Overlay v-if="shouldRender">
    <div
      :class="style.toast"
      :data-type="type"
      :data-position="displayedPosition"
      :data-alignment="displayedAlignment"
      :data-open="isAnimating || undefined"
      v-bind="$attrs"
      @mouseenter="isHovered = true"
      @mouseleave="isHovered = false"
      @focusin="handleFocusIn"
      @focusout="handleFocusOut"
      @keydown.capture="handleKeyDown"
    >
      <div :class="style['toast-content']">
        <Icon v-if="displayedIcon" :name="displayedIcon" :size="IconSize.xl" :class="style['toast-icon']" />
        <span :class="style['sr-only']">{{ ToastStatusMessageMap[type] }}</span>
        <span :class="style['toast-message']">{{ message }}</span>
      </div>
      <Button
        v-if="hasActionButton && actionButtonLabel"
        hierarchy="text"
        :is-reversed="type === 'neutral'"
        :label="actionButtonLabel"
        @click="emit('actionButtonClick')"
      />
      <IconButton
        v-if="hasCloseButton"
        data-testid="toast-close-button"
        name="close"
        :appearance="type === 'neutral' ? 'brand' : 'neutral'"
        hierarchy="transparent"
        :is-reversed="type === 'neutral'"
        :aria-label="ToastCloseButtonAriaLabel"
        @click="close"
      />
    </div>
  </Overlay>
</template>

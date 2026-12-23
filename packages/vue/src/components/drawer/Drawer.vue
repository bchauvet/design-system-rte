<script setup lang="ts">
import { DRAWER_PADDING, DRAWER_TRANSITION_DURATION } from "@design-system-rte/core/components/drawer/drawer.constants";
import type { DrawerProps as CoreDrawerProps } from "@design-system-rte/core/components/drawer/drawer.interface";
import { computeTransform, getDrawerConfigurationIssues } from "@design-system-rte/core/components/drawer/drawer.utils";
import { logError } from "@design-system-rte/core/utils/log-handlers";
import { computed, ref, shallowRef, watch } from "vue";

import Backdrop from "../../abstract/backdrop/Backdrop.vue";
import { useAnimatedMount } from "../../composables/useAnimatedMount";
import { useEscapeKey } from "../../composables/useEscapeKey";
import { useFocusTrap } from "../../composables/useFocusTrap";
import { useFreezeScroll } from "../../composables/useFreezeScroll";
import Divider from "../divider/Divider.vue";
import IconButton from "../iconButton/IconButton.vue";
import Overlay from "../overlay/Overlay.vue";

import style from "./Drawer.module.scss";
import DrawerPanel from "./DrawerPanel.vue";

type DrawerCallback = "onClose" | "onClickToggle" | "onClickPrimaryButton" | "onClickSecondaryButton";

interface DrawerProps extends Omit<CoreDrawerProps, DrawerCallback> {
  width?: string;
}

defineOptions({ inheritAttrs: false });

// The undefined default of fixedHeader matters: the styles tell "not provided" from false.
const {
  id,
  title,
  icon,
  iconAppearance,
  isOpen,
  closeOnOverlayClick,
  primaryButtonLabel,
  secondaryButtonLabel,
  isCollapsible,
  position = "modal",
  fixedHeader = undefined,
  showHeader = true,
  showFooter = true,
  closeOnEscape,
  isClosable = true,
  ariaLabel,
  width,
} = defineProps<DrawerProps>();

const emit = defineEmits<{
  "update:isOpen": [isOpen: boolean];
  close: [];
  clickToggle: [];
  clickPrimaryButton: [];
  clickSecondaryButton: [];
}>();

const slots = defineSlots<{
  /** Content of the page, next to the drawer. Only for the responsive position. */
  default?(): unknown;
  /** Replaces the default header. */
  header?(): unknown;
  /** Content of the drawer. */
  content(): unknown;
  /** Replaces the default footer. */
  footer?(): unknown;
}>();

// A drawer that is not correctly configured stays closed.
const configurationIssue = computed(() =>
  isOpen
    ? getDrawerConfigurationIssues({
        hasCustomHeader: !!slots.header,
        hasTitle: !!title,
        hasCustomFooter: !!slots.footer,
        hasPrimaryButtonLabel: !!primaryButtonLabel,
        position,
        hasMainContent: !!slots.default,
        hasDrawerContent: !!slots.content,
        showHeader,
        showFooter,
        hasAriaLabel: !!ariaLabel?.trim(),
      })
    : undefined,
);
watch(
  configurationIssue,
  (issue) => {
    if (issue) {
      logError("Drawer", issue);
    }
  },
  { immediate: true },
);

const isShown = computed(() => isOpen && !configurationIssue.value);
const isModal = computed(() => position === "modal");
const { shouldRender, isAnimating } = useAnimatedMount(() => isShown.value, DRAWER_TRANSITION_DURATION);

// Function refs: a named ref to a component would end up in the published types.
const panel = shallowRef<InstanceType<typeof DrawerPanel> | null>(null);
const openToggle = shallowRef<InstanceType<typeof IconButton> | null>(null);

function setPanel(instance: unknown) {
  panel.value = instance as InstanceType<typeof DrawerPanel> | null;
}

function setOpenToggle(instance: unknown) {
  openToggle.value = instance as InstanceType<typeof IconButton> | null;
}

const panelElement = computed(() => panel.value?.element ?? null);

useFocusTrap(panelElement, () => isModal.value && shouldRender.value);
useFreezeScroll(() => isModal.value && isShown.value);
useEscapeKey(
  () => {
    if (closeOnEscape) {
      close();
    }
  },
  // A modal drawer is the top layer even when Escape does not close it.
  () => isShown.value && (isModal.value || closeOnEscape),
);

// The toggle button and the divider follow the edge of the panel.
const panelWidth = ref(0);
watch(
  [panelElement, isAnimating, () => width],
  () => {
    panelWidth.value = panelElement.value?.clientWidth ?? 0;
  },
  { flush: "post" },
);

const panelProps = computed(() => ({
  id,
  title,
  icon,
  iconAppearance,
  isOpen: isShown.value,
  primaryButtonLabel,
  secondaryButtonLabel,
  isCollapsible,
  position,
  fixedHeader,
  showHeader,
  showFooter,
  isClosable,
  ariaLabel,
  isAnimating: isAnimating.value,
  panelWidth: panelWidth.value,
  onClose: close,
  onToggle: handleToggle,
  onClickPrimaryButton: () => emit("clickPrimaryButton"),
  onClickSecondaryButton: () => emit("clickSecondaryButton"),
}));

function close() {
  emit("update:isOpen", false);
  emit("close");
}

let mustMoveFocus = false;

function handleToggle() {
  mustMoveFocus = !isModal.value;
  emit("update:isOpen", !isOpen);
  emit("clickToggle");
}

// Each of the two toggle buttons takes the place of the other: the focus follows. The focus trap
// takes care of it in the modal position.
watch(
  isAnimating,
  (isNowOpen) => {
    if (!mustMoveFocus) {
      return;
    }
    mustMoveFocus = false;
    if (isNowOpen) {
      panel.value?.focusToggle();
    } else {
      openToggle.value?.element?.focus({ preventScroll: true });
    }
  },
  { flush: "post" },
);
</script>

<template>
  <div v-if="position === 'responsive'" :class="style['drawer-responsive-container']">
    <IconButton
      v-if="isCollapsible"
      :ref="setOpenToggle"
      :class="style['drawer-toggle']"
      :style="{
        position: 'absolute',
        top: '24px',
        right: '4px',
        transition: 'transform 240ms ease-out',
        opacity: isAnimating ? 0 : 1,
        visibility: isAnimating ? 'hidden' : 'visible',
        transform: computeTransform(isAnimating, panelWidth, DRAWER_PADDING),
      }"
      name="right-panel-open"
      size="l"
      hierarchy="primary"
      :aria-label="`Open drawer ${id}`"
      @click="handleToggle"
    />
    <Divider
      orientation="vertical"
      :style="{
        position: 'absolute',
        right: '0px',
        transition: 'transform 240ms ease-out',
        visibility: isAnimating ? 'visible' : 'hidden',
        transform: computeTransform(isAnimating, panelWidth),
      }"
    />
    <div
      :class="style['drawer-children']"
      :data-open="isAnimating"
      :style="{ marginRight: isAnimating ? width : '0px' }"
    >
      <slot />
    </div>
    <DrawerPanel
      :ref="setPanel"
      role="region"
      :style="{
        width,
        transform: isAnimating ? 'none' : `translateX(${width || '100%'})`,
        visibility: isAnimating ? 'visible' : 'hidden',
      }"
      v-bind="{ ...panelProps, ...$attrs }"
    >
      <template v-if="$slots.header" #header><slot name="header" /></template>
      <template #content><slot name="content" /></template>
      <template v-if="$slots.footer" #footer><slot name="footer" /></template>
    </DrawerPanel>
  </div>
  <template v-else>
    <IconButton
      v-if="isCollapsible"
      :ref="setOpenToggle"
      :class="style['drawer-toggle']"
      :style="{
        position: 'absolute',
        top: '24px',
        right: '4px',
        opacity: isAnimating ? 0 : 1,
        visibility: isAnimating ? 'hidden' : 'visible',
      }"
      name="right-panel-open"
      size="l"
      hierarchy="primary"
      :aria-label="`Open drawer ${id}`"
      @click="handleToggle"
    />
    <Overlay v-if="shouldRender" has-backdrop>
      <Backdrop :is-animating="isAnimating" :is-interactive="closeOnOverlayClick" @click="close" />
      <DrawerPanel
        :ref="setPanel"
        role="dialog"
        aria-modal="true"
        :style="{ width }"
        v-bind="{ ...panelProps, ...$attrs }"
      >
        <template v-if="$slots.header" #header><slot name="header" /></template>
        <template #content><slot name="content" /></template>
        <template v-if="$slots.footer" #footer><slot name="footer" /></template>
      </DrawerPanel>
    </Overlay>
  </template>
</template>

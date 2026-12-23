<script setup lang="ts">
import type { ModalProps as CoreModalProps } from "@design-system-rte/core/components/modal/modal.interface";
import { computed, useId, useTemplateRef } from "vue";

import Backdrop from "../../abstract/backdrop/Backdrop.vue";
import BaseFooter from "../../abstract/baseFooter/BaseFooter.vue";
import BaseHeader from "../../abstract/baseHeader/BaseHeader.vue";
import { useAnimatedMount } from "../../composables/useAnimatedMount";
import { useEscapeKey } from "../../composables/useEscapeKey";
import { useFocusTrap } from "../../composables/useFocusTrap";
import { useFreezeScroll } from "../../composables/useFreezeScroll";
import Overlay from "../overlay/Overlay.vue";

import style from "./Modal.module.scss";

interface ModalProps extends Omit<CoreModalProps, "id"> {
  id?: string;
}

defineOptions({ inheritAttrs: false });

const { id, isOpen, size = "m", closeOnOverlayClick = true } = defineProps<ModalProps>();

const emit = defineEmits<{
  "update:isOpen": [isOpen: boolean];
  close: [];
}>();

defineSlots<{
  /** Content displayed after the description. */
  default?(): unknown;
  /** Main action, usually a Button. */
  primaryButton(): unknown;
  /** Secondary action, usually a Button. */
  secondaryButton?(): unknown;
}>();

const { shouldRender, isAnimating } = useAnimatedMount(() => isOpen, 150);

const generatedId = `modal-${useId()}`;
const titleId = computed(() => `${id ?? generatedId}-modal-title`);
const descriptionId = computed(() => `${id ?? generatedId}-modal-desc`);

useFocusTrap(useTemplateRef<HTMLElement>("dialog"), () => shouldRender.value);
useFreezeScroll(() => isOpen);
useEscapeKey(close, () => isOpen);

function close() {
  emit("update:isOpen", false);
  emit("close");
}
</script>

<template>
  <Overlay v-if="shouldRender" has-backdrop>
    <Backdrop :is-animating="isAnimating" :is-interactive="closeOnOverlayClick" @click="close" />
    <dialog
      ref="dialog"
      :class="style['modal-container']"
      aria-modal="true"
      :aria-labelledby="titleId"
      :aria-describedby="description ? descriptionId : undefined"
      :data-size="size"
      :data-open="isAnimating"
      v-bind="$attrs"
    >
      <BaseHeader :title-id="titleId" :title="title" :icon="icon" :icon-appearance="iconAppearance" @close="close" />
      <div v-if="description || $slots.default" :class="style['modal-content']">
        <p v-if="description" :id="descriptionId" :class="style['modal-content-description']">{{ description }}</p>
        <slot />
      </div>
      <BaseFooter>
        <template #secondaryButton><slot name="secondaryButton" /></template>
        <template #primaryButton><slot name="primaryButton" /></template>
      </BaseFooter>
    </dialog>
  </Overlay>
</template>

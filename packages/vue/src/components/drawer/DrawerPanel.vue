<script setup lang="ts">
import type { DrawerProps as CoreDrawerProps } from "@design-system-rte/core/components/drawer/drawer.interface";
import {
  computeTransform,
  getDrawerAriaAttributes,
  shouldUseDrawerDefaultFooter,
  shouldUseDrawerDefaultHeader,
} from "@design-system-rte/core/components/drawer/drawer.utils";
import { computed, shallowRef, useTemplateRef } from "vue";

import BaseFooter from "../../abstract/baseFooter/BaseFooter.vue";
import BaseHeader from "../../abstract/baseHeader/BaseHeader.vue";
import { PassThrough } from "../button/button-badge";
import Button from "../button/Button.vue";
import IconButton from "../iconButton/IconButton.vue";

import style from "./Drawer.module.scss";

const TOGGLE_PADDING = 4;

type DrawerCallback = "onClose" | "onClickToggle" | "onClickPrimaryButton" | "onClickSecondaryButton";

export interface DrawerPanelProps extends Omit<CoreDrawerProps, DrawerCallback> {
  isAnimating: boolean;
  panelWidth: number;
}

const { id, title, showHeader, ariaLabel, primaryButtonLabel } = defineProps<DrawerPanelProps>();

const emit = defineEmits<{
  close: [];
  toggle: [];
  clickPrimaryButton: [];
  clickSecondaryButton: [];
}>();

const slots = defineSlots<{ header?(): unknown; content?(): unknown; footer?(): unknown }>();

const panel = useTemplateRef<HTMLDivElement>("panel");
// Function ref: a named ref to a component would end up in the published types.
const toggle = shallowRef<InstanceType<typeof IconButton> | null>(null);

function setToggle(instance: unknown) {
  toggle.value = instance as InstanceType<typeof IconButton> | null;
}

defineExpose({
  element: panel,
  focusToggle: () => toggle.value?.element?.focus({ preventScroll: true }),
});

const ariaAttributes = computed(() =>
  getDrawerAriaAttributes({ id, showHeader, hasCustomHeader: !!slots.header, hasTitle: !!title, ariaLabel }),
);
</script>

<template>
  <div
    ref="panel"
    :class="style.drawer"
    :data-open="isAnimating"
    :data-position="position"
    :data-fixed-header="fixedHeader"
    :aria-labelledby="ariaAttributes.ariaLabelledby"
    :aria-label="ariaAttributes.ariaLabel"
  >
    <component
      :is="fixedHeader ? PassThrough : 'div'"
      v-bind="fixedHeader ? undefined : { class: style['drawer-header-content'] }"
    >
      <IconButton
        v-if="isCollapsible"
        :ref="setToggle"
        :class="style['drawer-toggle']"
        :style="{ transition: 'none', transform: computeTransform(isAnimating, panelWidth, TOGGLE_PADDING) }"
        :name="isOpen ? 'right-panel-close' : 'right-panel-open'"
        size="l"
        hierarchy="primary"
        :aria-label="`Close drawer ${id}`"
        @click="emit('toggle')"
      />
      <template v-if="showHeader">
        <BaseHeader
          v-if="title && shouldUseDrawerDefaultHeader($slots.header, title)"
          :title-id="`${id}-drawer-title`"
          :title="title"
          :icon="icon"
          :icon-appearance="iconAppearance"
          :is-closable="isClosable"
          @close="emit('close')"
        />
        <slot v-else name="header" />
      </template>
      <div :class="style['drawer-content']" :data-fixed-header="fixedHeader || undefined" tabindex="-1">
        <slot name="content" />
      </div>
    </component>
    <div v-if="showFooter" :class="style['drawer-footer']" :data-fixed-header="fixedHeader">
      <BaseFooter v-if="primaryButtonLabel && shouldUseDrawerDefaultFooter($slots.footer, primaryButtonLabel)">
        <template #secondaryButton>
          <Button
            v-if="secondaryButtonLabel"
            :label="secondaryButtonLabel"
            hierarchy="secondary"
            @click="emit('clickSecondaryButton')"
          />
        </template>
        <template #primaryButton>
          <Button :label="primaryButtonLabel" hierarchy="primary" @click="emit('clickPrimaryButton')" />
        </template>
      </BaseFooter>
      <slot v-else name="footer" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { AccordionIconSizeMap } from "@design-system-rte/core/components/accordion/accordion.constants";
import type { AccordionProps as CoreAccordionProps } from "@design-system-rte/core/components/accordion/accordion.interface";
import { computed, ref, useId, useTemplateRef, watch } from "vue";

import { useAnimatedMount } from "../../composables/useAnimatedMount";
import Divider from "../divider/Divider.vue";
import Icon from "../icon/Icon.vue";

import style from "./Accordion.module.scss";

// The props and sizes deprecated in the core package are not carried over.
interface AccordionProps extends Omit<CoreAccordionProps, "isOpen" | "alignement" | "compactSpacing" | "size"> {
  size?: "s" | "l";
}

defineOptions({ inheritAttrs: false });

const { id, alignment = "right", appearance = "brand", size = "s" } = defineProps<AccordionProps>();

const isOpen = defineModel<boolean>("isOpen", { default: false });

const generatedId = useId();
const baseId = computed(() => id ?? generatedId);
const summaryId = computed(() => `accordion-summary-${baseId.value}`);
const contentId = computed(() => `accordion-content-${baseId.value}`);

const { isAnimating } = useAnimatedMount(() => isOpen.value, 120);

// The height of the panel follows its content, which may change while it is open.
const innerContent = useTemplateRef<HTMLDivElement>("innerContent");
const contentHeight = ref<number>();
watch(
  [innerContent, isOpen],
  ([element], _, onCleanup) => {
    if (!element) {
      return;
    }
    const resizeObserver = new ResizeObserver(() => updateContentHeight(element));
    resizeObserver.observe(element);
    updateContentHeight(element);
    onCleanup(() => resizeObserver.disconnect());
  },
  { flush: "post" },
);

function updateContentHeight(element: HTMLElement) {
  contentHeight.value = element.scrollHeight;
}

const height = computed(() => {
  if (!isOpen.value) {
    return "0px";
  }
  // Not measured yet when the accordion is rendered open.
  return contentHeight.value === undefined ? "auto" : `${contentHeight.value}px`;
});
</script>

<template>
  <div :class="style.accordion" :data-open="isOpen">
    <button
      type="button"
      data-testid="accordion-button"
      :data-appearance="appearance"
      :data-compact-spacing="isCompact"
      :data-size="size"
      :class="style['accordion-summary-container']"
      :disabled="disabled"
      :aria-expanded="isOpen"
      :aria-controls="contentId"
      v-bind="$attrs"
      @click="isOpen = !isOpen"
    >
      <div :id="summaryId" :class="style['accordion-summary']">
        <Icon
          v-if="alignment === 'left'"
          :class="style['accordion-chevron']"
          :data-animating="isAnimating"
          name="arrow-chevron-down"
          :size="AccordionIconSizeMap[size]"
        />
        <Icon v-if="icon" :name="icon" :size="AccordionIconSizeMap[size]" />
        <span :class="style['accordion-title']" :data-size="size">{{ title }}</span>
        <Icon
          v-if="alignment === 'right'"
          :class="style['accordion-chevron']"
          :data-animating="isAnimating"
          name="arrow-chevron-down"
          :size="AccordionIconSizeMap[size]"
        />
      </div>
    </button>
    <div
      :id="contentId"
      :class="style['accordion-content']"
      :data-open="isOpen"
      :data-animating="isAnimating"
      :data-disabled="disabled"
      :data-is-compact="isCompact"
      :aria-hidden="!isOpen"
      :inert="!isOpen"
      :aria-labelledby="summaryId"
      role="region"
      :style="{ boxSizing: 'content-box', height }"
    >
      <div ref="innerContent"><slot /></div>
    </div>
    <Divider thickness="light" />
  </div>
</template>

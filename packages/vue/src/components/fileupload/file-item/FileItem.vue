<script setup lang="ts">
import { FILE_UPLOAD_ITEM_ARIA_LABELS } from "@design-system-rte/core/components/file-upload/file-upload.constants";
import { extractFileNameParts, formatFileSize } from "@design-system-rte/core/components/file-upload/file-upload.util";
import { getTextWidth } from "@design-system-rte/core/utils/string.utils";
import { computed, ref, useId, useTemplateRef, watch } from "vue";

import AssistiveText from "../../assistivetext/AssistiveText.vue";
import { PassThrough } from "../../button/button-badge";
import Icon from "../../icon/Icon.vue";
import IconButton from "../../iconButton/IconButton.vue";
import Loader from "../../loader/Loader.vue";
import Tooltip from "../../tooltip/Tooltip.vue";

import style from "./FileItem.module.scss";

const { file, isError, errorMessage, isLoading } = defineProps<{
  file: File;
  isError: boolean;
  errorMessage?: string;
  isLoading: boolean;
  isRemoving: boolean;
  isCompact?: boolean;
}>();

const emit = defineEmits<{ remove: [] }>();

const errorMessageId = `file-error-${useId()}`;

const status = computed(() => {
  if (isLoading) {
    return FILE_UPLOAD_ITEM_ARIA_LABELS.LOADING;
  }
  return isError ? FILE_UPLOAD_ITEM_ARIA_LABELS.ERROR : FILE_UPLOAD_ITEM_ARIA_LABELS.SUCCESS;
});

const ELLIPSIS = "...";
const nameSlot = useTemplateRef<HTMLDivElement>("nameSlot");
const nameElement = useTemplateRef<HTMLSpanElement>("nameElement");
const displayedName = ref(file.name);
const isTruncated = computed(() => displayedName.value !== file.name);
const tooltipProps = computed(() =>
  isTruncated.value
    ? {
        label: file.name,
        shouldFocusTrigger: false,
        triggerStyles: { display: "block", maxWidth: "100%", minWidth: 0, overflow: "hidden", width: "100%" },
      }
    : undefined,
);

watch(
  [nameSlot, () => file],
  ([element], _, onCleanup) => {
    if (!element) {
      return;
    }
    const updateName = () => {
      if (nameElement.value) {
        displayedName.value = truncateFileName(file.name, element.clientWidth, getTextWidth(nameElement.value));
      }
    };
    const resizeObserver = new ResizeObserver(updateName);
    updateName();
    resizeObserver.observe(element);
    onCleanup(() => resizeObserver.disconnect());
  },
  { flush: "post" },
);

/** Shortens the middle of the name, so that its end and its extension remain visible. */
function truncateFileName(name: string, availableWidth: number, getWidth: (text: string) => number): string {
  if (availableWidth > 0 && getWidth(name) <= availableWidth) {
    return name;
  }

  const { baseName, fileType } = extractFileNameParts(name);
  const shorten = (length: number) => {
    const start = baseName.slice(0, Math.ceil(length / 2));
    const end = baseName.slice(baseName.length - Math.floor(length / 2));
    return `${start}${ELLIPSIS}${end}${fileType}`;
  };

  // Binary search of the longest name that fits.
  let shortest = 0;
  let longest = baseName.length;
  while (shortest < longest) {
    const middle = Math.ceil((shortest + longest) / 2);
    if (getWidth(shorten(middle)) <= availableWidth) {
      shortest = middle;
    } else {
      longest = middle - 1;
    }
  }
  return shorten(shortest);
}
</script>

<template>
  <div :class="style['rte-file-upload-file-container']" :data-is-removing="isRemoving">
    <div :class="style['rte-file-upload-file']">
      <div :class="style['rte-file-upload-file-icon']" aria-live="polite" aria-atomic="true">
        <span :class="style['sr-only']">{{ status }} : {{ file.name }}</span>
        <Loader v-if="isLoading" size="small" aria-hidden="true" />
        <Icon v-else-if="isError" name="error" :size="20" color="var(--content-danger-default)" />
        <Icon v-else name="check-circle" :size="20" color="var(--content-success-default)" />
      </div>
      <div ref="nameSlot" :class="style['rte-file-upload-file-name-slot']">
        <component :is="tooltipProps ? Tooltip : PassThrough" v-bind="tooltipProps">
          <span ref="nameElement" :class="style['rte-file-upload-file-name']" :data-is-compact="isCompact">{{
            displayedName
          }}</span>
        </component>
      </div>
      <span :class="style['rte-file-upload-file-size']" :data-is-compact="isCompact">
        {{ formatFileSize(file.size) }}
      </span>
      <IconButton
        name="close"
        appearance="neutral"
        hierarchy="transparent"
        :aria-label="`Supprimer le fichier sélectionné : ${file.name}`"
        :aria-describedby="errorMessage ? errorMessageId : undefined"
        @click="emit('remove')"
      />
    </div>
    <div v-if="errorMessage" role="alert">
      <AssistiveText :id="errorMessageId" :label="errorMessage" appearance="error" />
    </div>
  </div>
</template>

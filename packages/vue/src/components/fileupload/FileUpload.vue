<script setup lang="ts">
import type { FileUploadProps as CoreFileUploadProps } from "@design-system-rte/core/components/file-upload/file-upload.interface";
import { computed, onBeforeUnmount, ref, shallowRef, useId, useTemplateRef } from "vue";

import AssistiveText from "../assistivetext/AssistiveText.vue";
import Button from "../button/Button.vue";
import Label from "../label/Label.vue";

import FileItem from "./file-item/FileItem.vue";
import style from "./FileUpload.module.scss";

// The props of InputProps that have no effect on the React component are left out.
interface FileUploadProps extends Omit<
  CoreFileUploadProps,
  | "id"
  | "onChange"
  | "onUpload"
  | "onRemovingFile"
  | "defaultValue"
  | "errorMessage"
  | "labelId"
  | "labelPosition"
  | "readonly"
  | "readOnly"
  | "showResetIcon"
> {
  id?: string;
  /** Sends a file. The component displays the progress and the result from the returned promise. */
  onUpload?: (file: File) => Promise<void>;
}

interface SelectedFile {
  key: number;
  file: File;
  isLoading: boolean;
  isRemoving: boolean;
  uploadError?: string;
}

const REMOVE_ANIMATION_DURATION = 300;

const {
  id,
  label,
  showLabel = true,
  assistiveTextLabel,
  assistiveAppearance = "description",
  showAssistiveText = true,
  multiple,
  onUpload,
  uploadErrorMessage = "Erreur lors du téléchargement du fichier.",
  errorFilesMap = [],
} = defineProps<FileUploadProps>();

const emit = defineEmits<{
  /** Emitted with the whole list, when files are added or removed. */
  change: [files: File[]];
  removingFile: [file: File];
}>();

const input = useTemplateRef<HTMLInputElement>("input");

// Function ref: a named ref to a component would end up in the published types.
const button = shallowRef<InstanceType<typeof Button> | null>(null);
function setButton(instance: unknown) {
  button.value = instance as InstanceType<typeof Button> | null;
}

const generatedId = `file-upload-${useId()}`;
const inputId = computed(() => id ?? generatedId);
const assistiveTextId = computed(() => `${inputId.value}-assistive-text`);

const selectedFiles = ref<SelectedFile[]>([]);
const removalAnnouncement = ref("");
const removalTimeouts = new Set<ReturnType<typeof setTimeout>>();
let nextKey = 0;

const hasFileError = computed(
  () => errorFilesMap.some(Boolean) || selectedFiles.value.some(({ uploadError }) => uploadError),
);
const hasAssistiveText = computed(() => showAssistiveText && !!assistiveTextLabel && !hasFileError.value);

function emitChange() {
  emit(
    "change",
    selectedFiles.value.map(({ file }) => file),
  );
}

function handleChange(event: Event) {
  const files = Array.from((event.target as HTMLInputElement).files ?? []);
  const addedFiles = files.map((file) => ({ key: nextKey++, file, isLoading: false, isRemoving: false }));
  selectedFiles.value = multiple ? [...selectedFiles.value, ...addedFiles] : addedFiles;
  emitChange();
  addedFiles.forEach(({ key }) => upload(key));
}

async function upload(key: number) {
  // Read again from the list, whose objects are reactive.
  const selectedFile = selectedFiles.value.find((other) => other.key === key);
  if (!onUpload || !selectedFile) {
    return;
  }

  selectedFile.isLoading = true;
  try {
    await onUpload(selectedFile.file);
  } catch (error) {
    selectedFile.uploadError =
      typeof uploadErrorMessage === "function" ? uploadErrorMessage(selectedFile.file, error) : uploadErrorMessage;
  } finally {
    selectedFile.isLoading = false;
  }
}

function removeFile(selectedFile: SelectedFile) {
  if (selectedFile.isRemoving) {
    return;
  }

  selectedFile.isRemoving = true;
  const remainingCount = selectedFiles.value.filter(({ isRemoving }) => !isRemoving).length;
  const plural = remainingCount > 1 ? "s" : "";
  removalAnnouncement.value = `${selectedFile.file.name} a été supprimé. ${remainingCount} fichier${plural} restant${plural}.`;

  // Allows the same file to be selected again.
  if (input.value) {
    input.value.value = "";
  }
  button.value?.element?.focus();

  const timeoutId = setTimeout(() => {
    removalTimeouts.delete(timeoutId);
    selectedFiles.value = selectedFiles.value.filter(({ key }) => key !== selectedFile.key);
    emit("removingFile", selectedFile.file);
    emitChange();
  }, REMOVE_ANIMATION_DURATION);
  removalTimeouts.add(timeoutId);
}

onBeforeUnmount(() => removalTimeouts.forEach((timeoutId) => clearTimeout(timeoutId)));
</script>

<template>
  <div :class="style['rte-file-upload']">
    <input
      :id="inputId"
      ref="input"
      type="file"
      :multiple="multiple"
      :class="style['rte-file-upload-input']"
      :aria-label="showLabel ? undefined : label"
      :aria-describedby="hasAssistiveText ? assistiveTextId : undefined"
      :aria-invalid="isError || undefined"
      :disabled="disabled"
      :accept="accept"
      @change="handleChange"
    />
    <Label
      v-if="showLabel && label"
      :html-for="inputId"
      :label="label"
      :required="required"
      :show-label-requirement="showLabelRequirement"
    />
    <AssistiveText
      v-if="hasAssistiveText && assistiveTextLabel"
      :id="assistiveTextId"
      :label="assistiveTextLabel"
      :appearance="isError ? 'error' : assistiveAppearance"
      :show-icon="showAssistiveIcon"
      :href="assistiveTextLink"
    />
    <div :class="style['rte-file-upload-button-slot']">
      <Button
        :ref="setButton"
        :disabled="disabled"
        hierarchy="primary"
        :label="buttonLabel"
        icon="upload"
        :size="compactSpacing ? 's' : 'm'"
        :class="[style['rte-file-upload-button'], { [style['rte-file-upload-button-compact']]: compactSpacing }]"
        @click="input?.click()"
      />
    </div>
    <div :class="style['rte-file-upload-files']">
      <FileItem
        v-for="(selectedFile, index) in selectedFiles"
        :key="selectedFile.key"
        :file="selectedFile.file"
        :is-loading="selectedFile.isLoading"
        :is-removing="selectedFile.isRemoving"
        :is-error="!!selectedFile.uploadError || !!errorFilesMap[index]"
        :error-message="selectedFile.uploadError || errorFilesMap[index] || undefined"
        :is-compact="compactSpacing"
        @remove="removeFile(selectedFile)"
      />
    </div>
    <div role="status" aria-atomic="true" :class="style['sr-only']">{{ removalAnnouncement }}</div>
  </div>
</template>

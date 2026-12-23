<script setup lang="ts">
import style from "./Backdrop.module.scss";

const { isInteractive } = defineProps<{ isAnimating: boolean; isInteractive: boolean }>();

const emit = defineEmits<{ click: [] }>();

function handleClick() {
  if (isInteractive) {
    emit("click");
  }
}
</script>

<template>
  <div :class="style.backdrop" :data-open="isAnimating" :data-interactive="isInteractive" @click="handleClick" />
</template>

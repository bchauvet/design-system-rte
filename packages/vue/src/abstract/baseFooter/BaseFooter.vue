<script setup lang="ts">
import style from "./BaseFooter.module.scss";
</script>

<template>
  <div :class="style['base-footer']">
    <slot name="secondaryButton" />
    <slot name="primaryButton" />
  </div>
</template>

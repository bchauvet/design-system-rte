<script setup lang="ts">
import Overlay from "../../overlay/Overlay.vue";
import style from "../Toast.module.scss";

import { provideToastQueue } from "./toast-queue";

const { announcement } = provideToastQueue();
</script>

<template>
  <Overlay>
    <div role="status" aria-atomic="true" :class="style['sr-only']">{{ announcement }}</div>
  </Overlay>
  <slot />
</template>

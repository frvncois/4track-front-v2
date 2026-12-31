<script setup lang="ts">
/** The lane surface: button tint at half strength and one grid line per second. */
import { PPS } from './wave'
withDefaults(defineProps<{ height?: number; seconds?: number; dim?: boolean }>(), { height: 76, seconds: 12, dim: false })
</script>

<template>
  <div class="relative overflow-hidden bg-button/50" :style="{ height: height + 'px' }">
    <span v-for="s in seconds" :key="s" class="absolute inset-y-0 w-px bg-[rgba(128,128,128,0.2)]" :style="{ left: (s - 1) * PPS + 'px' }" />
    <slot />
    <div v-if="dim" class="absolute inset-0 bg-black/45" />
  </div>
</template>

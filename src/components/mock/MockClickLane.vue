<script setup lang="ts">
import MockChip from './MockChip.vue'
import { PPS } from './wave'
withDefaults(defineProps<{ muted?: boolean; seconds?: number }>(), { muted: false, seconds: 8 })
const beats = (s: number) => Math.floor(s / 0.5)
</script>

<template>
  <div class="bg-bg rounded overflow-hidden">
    <div class="flex items-center justify-between h-9 px-2 border-y border-light/10">
      <span class="flex items-center gap-2 font-mono text-[10px] font-medium text-light"><span class="w-1.5 h-1.5 rounded-full bg-accent" />Metronome</span>
      <div class="flex gap-2"><MockChip text="4/4" :width="40" /><MockChip text="120 BPM" :width="64" /></div>
    </div>
    <div class="relative h-[22px] bg-button/50 overflow-hidden" :style="{ opacity: muted ? 0.3 : 1 }">
      <span
        v-for="k in beats(seconds) + 1" :key="k"
        class="absolute top-1/2 rounded-full"
        :class="(k - 1) % 4 === 0 ? 'w-1.5 h-1.5 -mt-[3px] -ml-[3px] bg-light' : 'w-1 h-1 -mt-0.5 -ml-0.5 bg-accent/70'"
        :style="{ left: (k - 1) * 0.5 * PPS + 'px' }"
      />
    </div>
  </div>
</template>

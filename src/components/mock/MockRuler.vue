<script setup lang="ts">
import { PPS } from './wave'
withDefaults(defineProps<{ loop?: boolean; playhead: number; seconds?: number }>(), { loop: false, seconds: 8 })
const LS = 2.5, LE = 4.5
</script>

<template>
  <div class="relative h-[30px] bg-surface rounded overflow-hidden" :style="{ minWidth: (seconds + 0.5) * PPS + 'px' }">
    <template v-if="loop">
      <span class="absolute top-0 h-[30px] bg-orange/20" :style="{ left: LS * PPS + 'px', width: (LE - LS) * PPS + 'px' }" />
      <span class="absolute top-0 w-2 h-[30px] rounded-sm bg-orange/80" :style="{ left: LS * PPS - 4 + 'px' }" />
      <span class="absolute top-0 w-2 h-[30px] rounded-sm bg-orange/80" :style="{ left: LE * PPS - 4 + 'px' }" />
    </template>
    <div v-for="s in seconds" :key="s" class="absolute top-0 w-10 grid justify-items-center gap-0.5 pt-1 font-mono text-[10px] font-medium text-light" :style="{ left: s * PPS - 20 + 'px' }">
      <span>{{ s }}s</span><i class="block w-px h-1 bg-light" />
    </div>
    <template v-for="s in seconds" :key="'q' + s">
      <span v-for="q in 3" :key="q" class="absolute top-[13.5px] w-[3px] h-[3px] rounded-full bg-light/10" :style="{ left: ((s - 1) + q * 0.25) * PPS - 1.5 + 'px' }" />
    </template>
    <span class="absolute top-[3px] w-3 h-6 rounded-[3px] bg-[rgba(255,59,48,0.5)]" :style="{ left: playhead * PPS - 6 + 'px' }" />
  </div>
</template>

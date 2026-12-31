<script setup lang="ts">
/** A region clip as RegionView draws it: 60pt tall, radius 4, name and duration. */
withDefaults(defineProps<{ width: number; name?: string; duration?: number; selected?: boolean; reversed?: boolean; seed?: number; fade?: boolean }>(), { name: '', duration: 0, selected: false, reversed: false, seed: 1, fade: false })
import MockWave from './MockWave.vue'
</script>

<template>
  <div
    class="h-[60px] rounded overflow-hidden shrink-0"
    :class="selected ? 'bg-orange/25 shadow-[inset_0_0_0_1px_#d08024]' : 'bg-button/40 shadow-[inset_0_0_0_1px_rgba(240,219,164,0.5)]'"
    :style="{ width: width + 'px' }"
  >
    <MockWave :seed="seed" :count="Math.max(20, Math.round(width / 3))" :reversed="reversed" :width="width" :height="60" />
    <!-- Fade wedges: a half-black triangle with a cream diagonal, in over the first 0.5 s and out over the last 0.6 s. -->
    <svg v-if="fade" class="absolute inset-0" :viewBox="`0 0 ${width} 60`" :width="width" height="60" aria-hidden="true">
      <path :d="`M0 0 L25 0 L0 60 Z`" fill="rgba(23,18,15,0.5)" /><path d="M25 0 L0 60" stroke="rgba(240,219,164,0.7)" stroke-width="1" />
      <path :d="`M${width} 0 L${width - 30} 0 L${width} 60 Z`" fill="rgba(23,18,15,0.5)" /><path :d="`M${width - 30} 0 L${width} 60`" stroke="rgba(240,219,164,0.7)" stroke-width="1" />
    </svg>
    <div v-if="name" class="absolute top-1 left-1 grid gap-0.5 font-mono">
      <span class="text-[10px] font-medium text-light whitespace-nowrap">{{ name }}</span>
      <span class="text-[9px] text-light/70">{{ duration.toFixed(1) }}s</span>
    </div>
  </div>
</template>

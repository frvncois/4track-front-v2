<script setup lang="ts">
import MockChip from './MockChip.vue'
withDefaults(defineProps<{ track?: number; mode?: 'normal' | 'edit'; armed?: boolean; fx?: boolean; vol?: boolean; hint?: string }>(), { track: 1, mode: 'normal', armed: false, fx: false, vol: false, hint: 'Hold for options · drag to move' })
</script>

<template>
  <div class="flex items-center justify-between h-[38px] px-2 bg-bg border-y border-light/10">
    <span class="flex items-center gap-2 font-mono text-[10px] font-medium text-light"><span class="w-1.5 h-1.5 rounded-full" :class="armed ? 'bg-red' : 'bg-accent'" />Track {{ track }}</span>
    <div v-if="mode === 'normal'" class="flex gap-2">
      <MockChip text="FX" :width="40" :dot="fx" />
      <MockChip text="VOL" :width="40" :dot="vol" />
      <MockChip text="ARM" :width="40" :active="armed" arm />
    </div>
    <span v-else class="font-mono text-[9px] font-medium text-orange whitespace-nowrap">{{ hint }}</span>
  </div>
</template>

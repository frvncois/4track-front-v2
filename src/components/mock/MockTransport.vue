<script setup lang="ts">
import Icon from './Icon.vue'
import MockChip from './MockChip.vue'
import MockMeter from './MockMeter.vue'

const props = withDefaults(defineProps<{ state: 'idle' | 'playing' | 'recording' | 'loopOn'; time?: string }>(), { time: '1.50 s' })
const playing = () => props.state === 'playing'
const recording = () => props.state === 'recording'
</script>

<template>
  <div class="grid gap-5 px-4 pt-5 pb-2 bg-surface rounded">
    <div class="grid grid-cols-[1fr_auto_1fr] items-center gap-3">
      <MockChip text="TAKE 1 ⌄" :width="64" />
      <div class="flex items-center gap-[22px]">
        <span class="text-accent"><Icon name="backward.end.fill" :size="22" fill /></span>
        <span :class="playing() ? 'text-orange' : 'text-green'" :style="{ opacity: recording() ? 0.4 : 1 }"><Icon :name="playing() ? 'stop.circle.fill' : 'play.circle.fill'" :size="30" fill /></span>
        <span class="text-red" :style="{ opacity: playing() ? 0.4 : 1 }"><Icon :name="recording() ? 'stop.circle.fill' : 'circle.fill'" :size="30" fill /></span>
        <span class="text-accent"><Icon name="forward.end.fill" :size="22" fill /></span>
      </div>
      <span class="justify-self-end inline-flex items-center justify-center gap-1 w-14 h-5 rounded-[3px] bg-button border border-border font-mono text-[9px] font-medium text-light"><Icon name="questionmark.circle" :size="10" />HELP</span>
    </div>
    <div class="grid gap-2 justify-items-center">
      <MockMeter :level="recording() ? 0.72 : playing() ? 0.5 : 0" />
      <div class="flex items-center gap-1 font-mono text-[10px] font-medium text-light whitespace-nowrap tabular-nums">
        <span class="w-[3px] h-[3px] rounded-full" :class="recording() ? 'bg-red' : playing() ? 'bg-green' : 'bg-accent'" />
        <span>{{ time }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import MockCircle from './MockCircle.vue'
withDefaults(defineProps<{ title?: string; snap?: boolean; click?: boolean; loop?: boolean }>(), { title: 'Session #0001', snap: true, click: false, loop: false })
</script>

<template>
  <div class="flex items-center justify-between gap-3 px-4 py-3.5 bg-surface border-b border-light/10 rounded-t">
    <span class="font-mono text-[13px] font-bold text-light whitespace-nowrap overflow-hidden text-ellipsis">{{ title }}</span>
    <div class="flex gap-3 shrink-0">
      <MockCircle icon="repeat" :active="loop" />
      <MockCircle icon="arrow.left.and.line.vertical.and.arrow.right" :active="snap" />
      <MockCircle icon="metronome" :active="click" />
      <MockCircle icon="note.text" />
      <MockCircle icon="ellipsis" />
    </div>
  </div>
</template>

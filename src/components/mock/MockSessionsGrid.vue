<script setup lang="ts">
import Icon from './Icon.vue'
import MockCircle from './MockCircle.vue'
import MockCover from './MockCover.vue'
</script>

<template>
  <div class="grid gap-4 p-3 bg-bg rounded">
    <div class="flex items-center justify-between">
      <span class="flex items-center gap-2 font-mono text-[10px] font-medium text-light"><i class="w-[3px] h-[3px] rounded-full bg-light" />SESSIONS</span>
      <div class="flex items-center gap-3">
        <MockCircle icon="magnifyingglass" />
        <span class="inline-flex items-center gap-1.5 h-8 px-2.5 rounded-2xl bg-red text-light font-mono text-[9px] font-medium"><Icon name="plus" :size="12" />CREATE SESSION</span>
      </div>
    </div>
    <div class="grid grid-cols-2 gap-3">
      <div v-for="n in ['Session #0001', 'Session #0002']" :key="n" class="grid gap-2 p-2 justify-items-center">
        <MockCover :seed="n"><span class="absolute top-1.5 right-1.5 w-[26px] h-[26px] rounded-full grid place-items-center bg-surface/70 text-light"><Icon name="ellipsis" :size="12" /></span></MockCover>
        <span class="font-mono text-[10px] font-medium text-light">{{ n }}</span>
      </div>
    </div>
  </div>
</template>

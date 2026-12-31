<script setup lang="ts">
import Icon from './Icon.vue'
import MockCover from './MockCover.vue'
const ROWS: [string, string][] = [['Session #0001-2026-10-27-1432', '2:14'], ['Late night idea', '0:48']]
</script>

<template>
  <div class="grid gap-2">
    <div v-for="[n, d] in ROWS" :key="n" class="flex items-center gap-3 p-3 bg-button rounded-lg">
      <MockCover :seed="n" :radius="8" class="w-[50px] shrink-0" />
      <div class="flex-1 min-w-0 grid gap-1 font-mono"><span class="text-[10px] font-medium text-light whitespace-nowrap overflow-hidden text-ellipsis">{{ n }}</span><span class="text-[9px] text-ink-2">{{ d }}</span></div>
      <span class="w-8 h-8 grid place-items-center rounded-2xl bg-surface/70 text-light"><Icon name="ellipsis" :size="14" /></span>
    </div>
  </div>
</template>

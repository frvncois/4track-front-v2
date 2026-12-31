<script setup lang="ts">
import Icon from './Icon.vue'
import MockSlider from './MockSlider.vue'
interface Row { label: string; value: string; position: number }
defineProps<{ title: string; rows: Row[]; reset?: boolean }>()
</script>

<template>
  <div class="grid gap-3">
    <span class="flex items-center gap-2 font-mono text-[10px] font-medium text-light"><i class="w-[3px] h-[3px] rounded-full bg-light" />{{ title }}</span>
    <div class="grid gap-4 p-4 bg-bg rounded-lg">
      <div v-for="r in rows" :key="r.label" class="grid gap-2">
        <div class="flex justify-between font-mono text-[10px] font-medium text-light"><span>{{ r.label }}</span><span class="text-accent tabular-nums">{{ r.value }}</span></div>
        <MockSlider :position="r.position" />
      </div>
    </div>
    <div v-if="reset" class="flex justify-center items-center gap-1.5 p-3.5 rounded-lg bg-button font-mono text-[10px] font-medium text-light"><Icon name="arrow.counterclockwise" :size="14" />RESET</div>
  </div>
</template>

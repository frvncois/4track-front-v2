<script setup lang="ts">
const props = withDefaults(defineProps<{ level: number; thresholds?: boolean }>(), { thresholds: false })
const fill = () => (props.level > 0.8 ? 'bg-red' : props.level > 0.6 ? 'bg-orange' : 'bg-green')
</script>

<template>
  <div class="grid gap-1.5 w-full">
    <div class="relative" :class="thresholds ? 'h-2.5' : 'h-1'">
      <div class="absolute left-0 top-0 h-1 w-full rounded bg-accent/10" />
      <div class="absolute left-0 top-0 h-1 rounded" :class="fill()" :style="{ width: Math.min(1, level) * 100 + '%' }" />
      <template v-if="thresholds">
        <span class="absolute top-0 w-px h-2.5 bg-light/40 left-[60%]" />
        <span class="absolute top-0 w-px h-2.5 bg-light/40 left-[80%]" />
      </template>
    </div>
    <div v-if="thresholds" class="flex justify-between font-mono text-[9px] text-ink-2">
      <span>GREEN&nbsp;&nbsp;OK</span><span>ORANGE&nbsp;&nbsp;HOT</span><span>RED&nbsp;&nbsp;CLIP</span>
    </div>
  </div>
</template>

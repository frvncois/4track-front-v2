<script setup lang="ts">
/** A generated session cover: the app's gradient cropped at a seed-dependent spot. */
import { computed } from 'vue'
const props = withDefaults(defineProps<{ seed: string; radius?: number }>(), { radius: 12 })
const pos = computed(() => {
  let h = 2166136261
  for (const c of props.seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619)
  return `${(h >>> 0) % 100}% ${((h >>> 8) >>> 0) % 100}%`
})
</script>

<template>
  <div class="grad relative aspect-square overflow-hidden bg-[length:320%]" :style="{ borderRadius: radius + 'px', backgroundPosition: pos }"><slot /></div>
</template>

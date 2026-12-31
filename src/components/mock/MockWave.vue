<script setup lang="ts">
import { computed } from 'vue'
import { samples } from './wave'

const props = withDefaults(defineProps<{ seed: number; count?: number; reversed?: boolean; color?: string; width: number; height: number }>(), { count: 60, reversed: false, color: 'rgba(240, 219, 164, 0.7)' })
const bars = computed(() => {
  const s = samples(props.seed, props.count)
  return props.reversed ? [...s].reverse() : s
})
</script>

<template>
  <svg :viewBox="`0 0 ${width} ${height}`" :width="width" :height="height" preserveAspectRatio="none" aria-hidden="true">
    <template v-for="(a, i) in bars" :key="i">
      <rect
        :x="(i * width) / bars.length + 0.4"
        :y="height / 2 - a * (height / 2) * 0.9"
        :width="Math.max(1, width / bars.length - 0.8)"
        :height="a * height * 0.9"
        :fill="color"
        rx="0.5"
      />
    </template>
  </svg>
</template>

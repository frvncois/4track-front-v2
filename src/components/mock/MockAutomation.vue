<script setup lang="ts">
import MockChip from './MockChip.vue'
import MockLaneBase from './MockLaneBase.vue'
import MockRegion from './MockRegion.vue'
import { PPS } from './wave'

const H = 76, INSET = 10, W = 600
const points: [number, number][] = [[0.4, 0.2], [2.0, 0.85], [3.6, 0.5], [5.4, 0.65]]
const pt = (p: [number, number]) => ({ x: p[0] * PPS, y: INSET + (1 - p[1]) * (H - INSET * 2) })
const path = (() => {
  const first = pt(points[0]!), last = pt(points[points.length - 1]!)
  return `M0 ${first.y} ` + points.map((p) => { const q = pt(p); return `L${q.x} ${q.y}` }).join(' ') + ` L${W} ${last.y}`
})()
</script>

<template>
  <div class="bg-bg rounded overflow-hidden">
    <div class="flex items-center justify-between h-[38px] px-2">
      <span class="flex items-center gap-2 font-mono text-[10px] font-medium text-light"><span class="w-1.5 h-1.5 rounded-full bg-accent" />VOLUME</span>
      <div class="flex gap-2"><MockChip text="REMOVE" :width="56" /><MockChip text="SAVE" :width="48" active /></div>
    </div>
    <MockLaneBase :height="H" dim>
      <MockRegion class="absolute" :style="{ left: 0.3 * PPS + 'px', top: '8px' }" :width="2.6 * PPS" name="Region 1" :duration="2.6" :seed="1" />
      <MockRegion class="absolute" :style="{ left: 3.4 * PPS + 'px', top: '8px' }" :width="2.0 * PPS" name="Region 2" :duration="2.0" :seed="2" />
      <svg class="absolute inset-0 z-[2]" :viewBox="`0 0 ${W} ${H}`" :width="W" :height="H" preserveAspectRatio="none">
        <path :d="path + ` L${W} ${H} L0 ${H} Z`" fill="rgba(208, 128, 36, 0.12)" />
        <path :d="path" fill="none" stroke="#d08024" stroke-width="2" stroke-linejoin="round" />
        <circle v-for="(p, i) in points" :key="i" :cx="pt(p).x" :cy="pt(p).y" r="6" fill="#d08024" stroke="#17120f" stroke-width="1.5" />
      </svg>
    </MockLaneBase>
  </div>
</template>

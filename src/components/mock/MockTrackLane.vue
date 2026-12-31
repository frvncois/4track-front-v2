<script setup lang="ts">
import MockTrackHeader from './MockTrackHeader.vue'
import MockLaneBase from './MockLaneBase.vue'
import MockRegion from './MockRegion.vue'
import { PPS } from './wave'

interface R { start: number; duration: number; name: string; reversed: boolean }
const props = defineProps<{ regions: R[]; selected: number | null; playhead: number }>()
const sel = () => (props.selected === null ? null : props.regions[props.selected])
</script>

<template>
  <div class="bg-bg rounded overflow-hidden">
    <MockTrackHeader :track="1" :mode="sel() ? 'edit' : 'normal'" />
    <MockLaneBase :height="76">
      <MockRegion
        v-for="(r, i) in regions" :key="i" class="absolute"
        :style="{ left: r.start * PPS + 'px', top: '8px' }"
        :width="Math.max(40, r.duration * PPS)" :name="r.name" :duration="r.duration" :selected="i === selected" :reversed="r.reversed" :seed="i + 1"
      />
      <span class="absolute inset-y-0 w-0.5 bg-[#ff3b30]" :style="{ left: playhead * PPS - 1 + 'px' }" />
    </MockLaneBase>
  </div>
</template>

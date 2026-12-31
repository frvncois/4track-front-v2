<script setup lang="ts">
import Icon from './Icon.vue'
import MockWave from './MockWave.vue'
const CS = 0.15, CE = 0.78
</script>

<template>
  <div class="grid gap-4">
    <div class="relative text-center font-mono text-[10px] font-medium text-light"><span>Import Audio</span><Icon name="xmark" :size="14" class="absolute right-0 top-0 text-light" /></div>
    <div class="relative h-[120px] rounded-lg overflow-hidden bg-button/40">
      <MockWave :seed="4" :count="110" :width="600" :height="120" class="absolute inset-0 w-full h-full" />
      <span class="absolute inset-y-0 bg-black/60" :style="{ left: 0, width: CS * 100 + '%' }" />
      <span class="absolute inset-y-0 bg-black/60" :style="{ left: CE * 100 + '%', right: 0 }" />
      <span class="absolute inset-y-0 border-2 border-orange" :style="{ left: CS * 100 + '%', width: (CE - CS) * 100 + '%' }" />
      <span class="absolute top-[50px] w-5 h-5 rounded-full bg-orange" :style="{ left: `calc(${CS * 100}% - 10px)` }" />
      <span class="absolute top-[50px] w-5 h-5 rounded-full bg-orange" :style="{ left: `calc(${CE * 100}% - 10px)` }" />
    </div>
    <div class="flex items-center justify-between gap-3 p-3 bg-bg rounded-lg">
      <span class="flex-1 inline-flex justify-center items-center gap-1.5 p-2.5 rounded-md bg-button font-mono text-[10px] font-medium text-light"><Icon name="play.fill" :size="12" fill />PLAY PREVIEW</span>
      <span class="grid justify-items-end gap-0.5 font-mono text-light"><small class="text-[9px] text-light/50">DURATION</small><b class="text-[15px] font-normal">1:42</b></span>
    </div>
    <div class="grid gap-3">
      <span class="flex items-center gap-2 font-mono text-[10px] font-medium text-light"><i class="w-[3px] h-[3px] rounded-full bg-light" />ADD TO TRACK</span>
      <div class="flex gap-2"><span v-for="n in 4" :key="n" class="flex-1 text-center px-2.5 py-1.5 rounded-2xl font-mono text-[9px] whitespace-nowrap" :class="n === 2 ? 'bg-orange text-surface' : 'bg-button text-light'">Track {{ n }}</span></div>
    </div>
    <div class="flex gap-3">
      <span class="flex-1 text-center p-3 rounded-lg bg-button border border-border font-mono text-[10px] font-medium text-light">CANCEL</span>
      <span class="flex-1 text-center p-3 rounded-lg bg-red border border-red font-mono text-[10px] font-medium text-light">IMPORT</span>
    </div>
  </div>
</template>

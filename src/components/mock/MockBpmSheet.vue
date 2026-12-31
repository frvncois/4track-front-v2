<script setup lang="ts">
import Icon from './Icon.vue'
import MockSlider from './MockSlider.vue'
</script>

<template>
  <div class="bg-bg rounded-lg overflow-hidden">
    <span class="block w-9 h-[5px] mx-auto mt-1.5 rounded-[3px] bg-white/30" />
    <div class="px-4 py-3 text-center font-mono text-[10px] font-medium text-light border-b border-light/10">Click track</div>
    <div class="grid gap-5 px-4 py-5">
      <div class="flex items-center justify-center gap-6">
        <span class="w-11 h-11 grid place-items-center rounded-lg bg-button border border-border text-light"><Icon name="minus" :size="16" /></span>
        <div class="min-w-[110px] grid justify-items-center gap-1 font-mono"><b class="text-[44px] font-bold leading-none text-light">120</b><span class="text-[10px] font-medium text-accent">BPM</span></div>
        <span class="w-11 h-11 grid place-items-center rounded-lg bg-button border border-border text-light"><Icon name="plus" :size="16" /></span>
      </div>
      <MockSlider :position="0.4" />
    </div>
  </div>
</template>

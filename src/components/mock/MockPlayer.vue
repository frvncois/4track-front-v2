<script setup lang="ts">
import Icon from './Icon.vue'
import MockCover from './MockCover.vue'
</script>

<template>
  <div class="grid justify-items-center gap-5 p-3 bg-surface rounded-lg text-light">
    <span class="font-mono text-[13px] font-bold">Session #0001</span>
    <div class="flex items-center gap-3">
      <Icon name="chevron.left" :size="12" class="text-ink-2" />
      <MockCover seed="Session #0001" :radius="16" class="w-[150px] shadow-[0_6px_12px_rgba(0,0,0,0.5)]" />
      <Icon name="chevron.right" :size="12" class="text-ink-2" />
    </div>
    <div class="w-[220px] grid gap-2">
      <div class="h-1 rounded-sm bg-white/20"><span class="block w-[90px] h-1 rounded-sm bg-white" /></div>
      <div class="flex justify-between font-mono text-[10px]"><span>0:52</span><span class="text-white/60">2:14</span></div>
    </div>
    <div class="flex items-center gap-10">
      <Icon name="backward.end.fill" :size="22" fill />
      <span class="text-green"><Icon name="play.circle.fill" :size="48" fill /></span>
      <Icon name="square.and.arrow.up" :size="22" class="text-accent" />
    </div>
  </div>
</template>

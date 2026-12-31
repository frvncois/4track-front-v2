<script setup lang="ts">
import Icon from './Icon.vue'
import MockRegion from './MockRegion.vue'
defineProps<{ overlay: 'move' | 'delete'; track?: number }>()
</script>

<template>
  <div class="relative w-[180px] mx-auto">
    <MockRegion :width="180" name="Region 1" :duration="3.6" :seed="2" class="opacity-70" />
    <div v-if="overlay === 'move'" class="absolute inset-0 grid place-content-center justify-items-center gap-1 rounded bg-black/70 text-orange font-mono text-[9px]">
      <Icon name="arrow.up.arrow.down" :size="24" /><span>Move to Track {{ track }}</span>
    </div>
    <div v-else class="absolute inset-0 grid place-content-center justify-items-center gap-1 rounded bg-black/80 text-red font-mono text-[10px]">
      <Icon name="trash.fill" :size="30" /><span>Release to Delete</span>
    </div>
  </div>
</template>

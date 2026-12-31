<script setup lang="ts">
defineProps<{ position: number }>()
</script>

<template>
  <div class="relative h-[27px]">
    <div class="absolute left-0 top-[11.5px] h-1 w-full rounded-sm bg-white/[0.18]" />
    <div class="absolute left-0 top-[11.5px] h-1 rounded-sm bg-accent" :style="{ width: Math.min(1, Math.max(0, position)) * 100 + '%' }" />
    <div class="absolute top-0 w-[27px] h-[27px] rounded-full bg-white shadow-[0_2px_3px_rgba(0,0,0,0.35)]" :style="{ left: `calc(${Math.min(1, Math.max(0, position)) * 100}% - 13.5px)` }" />
  </div>
</template>

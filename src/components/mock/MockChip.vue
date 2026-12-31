<script setup lang="ts">
/** The studio chip: FX, VOL, ARM, LOOP… 20pt tall, mono, bordered. */
defineProps<{ text: string; width?: number; active?: boolean; arm?: boolean; dot?: boolean }>()
</script>

<template>
  <span
    class="inline-flex items-center justify-center gap-1 h-5 px-[7px] font-mono text-[9px] font-medium tracking-[0.02em] uppercase rounded border whitespace-nowrap"
    :class="arm && active ? 'bg-red border-red text-light' : active ? 'bg-orange/15 border-orange/60 text-orange' : 'bg-button border-border text-light'"
    :style="{ width: width ? width + 'px' : undefined }"
  >
    <span v-if="dot" class="w-1 h-1 rounded-full bg-orange" />{{ text }}
  </span>
</template>

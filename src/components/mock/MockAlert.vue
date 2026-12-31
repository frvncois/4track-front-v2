<script setup lang="ts">
/** A system alert as iOS 26 draws it: left-aligned text, capsule buttons, the last one bold. */
defineProps<{ title: string; message: string; buttons: string[] }>()
</script>

<template>
  <div class="w-[320px] mx-auto p-5 grid gap-4 bg-[#2b2724]/95 backdrop-blur-xl rounded-[28px] shadow-[0_20px_60px_rgba(0,0,0,0.5)] font-[-apple-system,BlinkMacSystemFont,system-ui,sans-serif] text-white">
    <div class="grid gap-1.5"><b class="text-[17px] font-semibold">{{ title }}</b><p class="text-[15px] leading-[1.35] text-white/90">{{ message }}</p></div>
    <div v-if="buttons.length" class="grid gap-2.5" :class="buttons.length === 2 ? 'grid-cols-2' : 'grid-cols-1'">
      <span v-for="(b, i) in buttons" :key="b" class="h-11 grid place-items-center rounded-full bg-white/10 text-[17px]" :class="{ 'font-semibold': i === buttons.length - 1 }">{{ b }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import Icon from './Icon.vue'
interface Item { icon: string; title: string; destructive: boolean; submenu: boolean; divider?: boolean }
withDefaults(defineProps<{ items: Item[]; width?: number }>(), { width: 250 })
</script>

<template>
  <div class="mx-auto bg-[#3b3531]/80 backdrop-blur-2xl rounded-[22px] overflow-hidden shadow-[0_8px_24px_rgba(0,0,0,0.45)] font-[-apple-system,BlinkMacSystemFont,system-ui,sans-serif]" :style="{ width: `min(${width}px, 100%)` }">
    <div v-for="(it, i) in items" :key="i" class="flex items-center gap-3.5 px-4 py-[9px] text-[16px] whitespace-nowrap" :class="[it.destructive ? 'text-ios-red' : 'text-white', it.divider && 'mt-2 pt-[13px] border-t-[0.5px] border-t-white/15']">
      <Icon :name="it.icon" :size="17" class="shrink-0" />
      <span class="flex-1">{{ it.title }}</span>
      <Icon v-if="it.submenu" name="chevron.right" :size="12" class="opacity-60" />
    </div>
  </div>
</template>

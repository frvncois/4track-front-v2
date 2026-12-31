<script setup lang="ts">
import Icon from './Icon.vue'
withDefaults(defineProps<{ selected: 'sessions' | 'mixes' | 'info'; labels?: boolean }>(), { labels: false })
const TABS = [['sessions', 'mic.fill', 'SESSIONS'], ['mixes', 'opticaldisc', 'MIXES'], ['info', 'info.circle', 'INFO']] as const
</script>

<template>
  <div class="grid justify-items-center gap-2.5 py-3">
    <div class="flex gap-1.5 p-1.5 rounded-full bg-surface/85 border border-light/15 shadow-[0_10px_30px_rgba(0,0,0,0.35)]">
      <span v-for="[id, icon] in TABS" :key="id" class="w-14 h-11 grid place-items-center rounded-full" :class="selected === id ? 'bg-button text-red' : 'text-light'">
        <Icon :name="icon" :size="18" :fill="id === 'sessions'" />
      </span>
    </div>
    <div v-if="labels" class="flex gap-1 font-mono text-[9px] text-ink-2">
      <span v-for="[id, , label] in TABS" :key="id" class="w-16 text-center" :class="{ 'text-red': selected === id }">{{ label }}</span>
    </div>
  </div>
</template>

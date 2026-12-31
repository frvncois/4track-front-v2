<script setup lang="ts">
import Icon from './Icon.vue'
withDefaults(defineProps<{ icon: string; active?: boolean; size?: number }>(), { active: false, size: 32 })
</script>

<template>
  <span class="inline-grid place-items-center rounded-full" :class="active ? 'bg-orange/15 text-orange' : 'bg-button text-light'" :style="{ width: size + 'px', height: size + 'px' }">
    <Icon :name="icon" :size="Math.round(size * 0.44)" />
  </span>
</template>

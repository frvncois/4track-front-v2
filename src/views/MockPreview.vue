<script setup lang="ts">
/** Dev only: the phone screen flat at 402 × 874, state from the `shot` query param (JSON). */
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import PhoneApp from '@/components/mock/PhoneApp.vue'
import { studio, type Shot } from '@/scenes'
const route = useRoute()
const shot = computed<Shot>(() => {
  try { return { ...studio(), ...JSON.parse(String(route.query.shot ?? '{}')) } } catch { return studio() }
})
</script>

<template>
  <div class="fixed inset-0 z-[1000] grid place-items-start bg-black"><PhoneApp :shot="shot" /></div>
</template>

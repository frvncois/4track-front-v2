<script setup lang="ts">
import MainLogo from '@/assets/MainLogo.vue'
import TapeMachine from '@/assets/TapeMachine.vue'
</script>

<template>
  <div class="grad relative w-[402px] h-[874px] overflow-hidden grid place-items-center">
    <div class="absolute w-[150%] -left-1/4 top-[8%] text-light/50 [&_svg]:w-full [&_svg]:h-auto"><TapeMachine /></div>
    <MainLogo class="relative w-[150px] text-light drop-shadow-[0_8px_30px_rgba(0,0,0,0.35)]" />
  </div>
</template>

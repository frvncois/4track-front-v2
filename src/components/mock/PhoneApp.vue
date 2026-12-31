<script setup lang="ts">
import ScreenSplash from './ScreenSplash.vue'
import ScreenSessions from './ScreenSessions.vue'
import ScreenStudio from './ScreenStudio.vue'
import MockPlayer from './MockPlayer.vue'
import type { Shot } from '@/scenes'
defineProps<{ shot: Shot }>()
</script>

<template>
  <div class="relative w-[402px] h-[874px] bg-bg overflow-hidden [&>*]:absolute [&>*]:inset-0">
    <Transition name="screen">
      <ScreenSplash v-if="shot.screen === 'splash'" key="splash" />
      <ScreenStudio v-else-if="shot.screen === 'studio'" key="studio" :shot="shot" />
      <div v-else-if="shot.screen === 'player'" key="player" class="w-[402px] h-[874px] grid content-center p-6 bg-bg [&_.pl]:bg-transparent"><MockPlayer /></div>
      <ScreenSessions
        v-else :key="shot.screen" :tab="shot.screen"
        :search="shot.overlay === 'search'" :banner="shot.overlay === 'helpBanner'" :menu="shot.overlay === 'sessionMenu'" :mix-menu="shot.overlay === 'mixMenu'" :tip-jar="shot.overlay === 'tipJar'"
      />
    </Transition>
  </div>
</template>

<script setup lang="ts">
import MainLogo from '@/assets/MainLogo.vue'
import { tipjar } from '@/tipjar'
import { APP_STORE, SUPPORT_EMAIL, VERSION, IOS_MIN } from '@/content'

const year = new Date().getFullYear()
</script>

<template>
<footer class="bg-surface border-t border-rule">
  <div class="grid grid-cols-4 gap-x-pad gap-y-8 px-pad py-block max-[860px]:grid-cols-2">
    <div class="grid gap-3 content-start"><MainLogo class="w-20 text-light" /><p class="text-sm text-ink-2 max-w-[26ch]">A four-track recorder for iPhone. Made by one person, free for everyone.</p></div>
    <nav class="grid gap-2 content-start text-sm" aria-label="Guide"><span class="mono-tiny text-ink-3 mb-1">Guide</span><RouterLink to="/docs/getting-around" class="text-light hover:text-orange">Getting around</RouterLink><RouterLink to="/docs/recording" class="text-light hover:text-orange">Recording</RouterLink><RouterLink to="/docs/tracks-fx-vol" class="text-light hover:text-orange">Effects</RouterLink><RouterLink to="/docs/share-session" class="text-light hover:text-orange">Sharing</RouterLink></nav>
    <nav class="grid gap-2 content-start text-sm" aria-label="App"><span class="mono-tiny text-ink-3 mb-1">App</span><a :href="APP_STORE" class="text-light hover:text-orange">App Store</a><button type="button" class="text-left text-light hover:text-orange" @click="tipjar.open = true">Tip jar</button><RouterLink to="/docs/limits-troubleshooting" class="text-light hover:text-orange">Troubleshooting</RouterLink><a :href="`mailto:${SUPPORT_EMAIL}`" class="text-light hover:text-orange">Contact</a></nav>
    <nav class="grid gap-2 content-start text-sm" aria-label="Legal"><span class="mono-tiny text-ink-3 mb-1">Legal</span><RouterLink to="/privacy" class="text-light hover:text-orange">Privacy Policy</RouterLink><RouterLink to="/terms" class="text-light hover:text-orange">Terms of Use</RouterLink><RouterLink to="/legal/tips" class="text-light hover:text-orange">Tip Jar terms</RouterLink></nav>
  </div>
  <div class="flex flex-wrap justify-between gap-4 px-pad py-6 border-t border-rule mono-tiny text-ink-3">
    <span>&copy; {{ year }} 4TRACK · Montréal</span>
    <span>iPhone · {{ IOS_MIN }} and later · Version {{ VERSION }}</span>
  </div>
</footer>
</template>

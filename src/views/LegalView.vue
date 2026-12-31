<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import PrivacyText from '@/components/legal/PrivacyText.vue'
import TermsText from '@/components/legal/TermsText.vue'
import TipsText from '@/components/legal/TipsText.vue'
import SiteFooter from '@/components/SiteFooter.vue'
import { LEGAL_UPDATED } from '@/content'

/** One page, three tabs. /privacy and /terms open the matching tab so the app's links keep working. */
const TABS = [
  { id: 'privacy', label: 'Privacy Policy', path: '/privacy', lede: 'No accounts, no analytics, no servers of its own. Your recordings never leave your phone unless you send them.' },
  { id: 'terms', label: 'Terms of Use', path: '/terms', lede: 'The short agreement that comes with using 4TRACK. The app is free; tips are optional; what you record is yours.' },
  { id: 'tips', label: 'Tip Jar', path: '/legal/tips', lede: 'What a tip is, how one-time and monthly tips are billed, and how to cancel.' },
] as const

const route = useRoute()
const router = useRouter()
const active = computed(() => TABS.find((t) => t.id === route.meta.tab) ?? TABS[0])
</script>

<template>
  <main class="min-h-screen">
    <header class="px-pad pt-[clamp(3rem,8vh,5rem)] grid gap-6">
      <div class="grid gap-3">
        <span class="mono text-orange">Legal · Updated {{ LEGAL_UPDATED }}</span>
        <h1 class="text-[clamp(2.25rem,4vw,3.5rem)] font-medium tracking-[-0.025em] leading-[1.02] text-light">{{ active.label }}</h1>
        <p class="text-[clamp(1.125rem,1.6vw,1.375rem)] leading-[1.4] text-ink-2 max-w-[48ch]">{{ active.lede }}</p>
      </div>
      <nav class="flex gap-8 border-b border-rule" aria-label="Legal pages">
        <button
          v-for="t in TABS" :key="t.id"
          class="relative py-3 mono transition-colors"
          :class="active.id === t.id ? 'text-light' : 'text-ink-3 hover:text-light'"
          :aria-current="active.id === t.id ? 'page' : undefined"
          @click="router.push(t.path)"
        >
          {{ t.label }}
          <span v-if="active.id === t.id" class="absolute left-0 right-0 -bottom-px h-0.5 bg-orange rounded-full" />
        </button>
      </nav>
    </header>

    <Transition name="rise" mode="out-in">
      <article :key="active.id">
        <PrivacyText v-if="active.id === 'privacy'" />
        <TermsText v-else-if="active.id === 'terms'" />
        <TipsText v-else />
      </article>
    </Transition>
    <SiteFooter />
  </main>
</template>


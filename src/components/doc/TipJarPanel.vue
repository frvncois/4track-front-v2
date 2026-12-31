<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import MainLogo from '@/assets/MainLogo.vue'
import ArrowIcon from './ArrowIcon.vue'
import { tipjar } from '@/tipjar'
import { APP_STORE, SUPPORT_EMAIL } from '@/content'

/**
 * Bottom right: a small pill about the tip jar. Tapping it stretches the pill
 * into a full-height card, a third of the screen wide, with what 4TRACK is,
 * who makes it, how the tip jar works, and how to get in touch.
 */
function onKey(e: KeyboardEvent) { if (e.key === 'Escape' && tipjar.open) tipjar.open = false }

/* When a page has a footer, the pill stops above it instead of covering it. */
const lift = ref(0)
let raf = 0
function tick() {
  const f = document.querySelector('footer')
  lift.value = f ? Math.max(0, window.innerHeight - f.getBoundingClientRect().top) : 0
  raf = requestAnimationFrame(tick)
}
onMounted(() => { window.addEventListener('keydown', onKey); raf = requestAnimationFrame(tick) })
onBeforeUnmount(() => { window.removeEventListener('keydown', onKey); cancelAnimationFrame(raf) })
</script>

<template>
  <Transition name="fade">
    <button v-if="tipjar.open" class="fixed inset-0 z-[150] bg-black/40 backdrop-blur-[2px]" aria-label="Close" @click="tipjar.open = false" />
  </Transition>

  <Transition name="pill">
  <div
    v-if="!tipjar.hidden && (tipjar.shown || tipjar.open)"
    class="fixed right-8 bottom-8 z-[160] overflow-hidden rounded-[32px] bg-surface text-light shadow-[0_30px_80px_rgba(0,0,0,0.55)] transition-[width,height] duration-500 ease-out-soft"
    :style="tipjar.open ? undefined : { transform: `translateY(${-lift}px)` }"
    :class="tipjar.open
      ? 'w-[min(33vw,520px)] h-[calc(100dvh-4rem)] max-[960px]:w-[calc(100vw-4rem)]'
      : 'w-[232px] h-16'"
  >
    <!-- Pill -->
    <button v-if="!tipjar.open" class="group w-full h-full flex items-center gap-3 pl-2 pr-5 text-left cursor-pointer transition-colors hover:bg-button" @click="tipjar.open = true">
      <span class="w-12 h-12 rounded-full grid place-items-center bg-red text-light shrink-0 transition-transform group-hover:scale-105">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z" /></svg>
      </span>
      <b class="text-sm font-medium truncate">About 4TRACK</b>
      <ArrowIcon class="ml-auto text-ink-3 shrink-0 transition-[color,transform] group-hover:text-light group-hover:translate-x-0.5" />
    </button>

    <!-- Card -->
    <div v-else class="h-full grid grid-rows-[auto_1fr_auto] w-[min(33vw,520px)] max-[960px]:w-[calc(100vw-4rem)]">
      <div class="flex items-center justify-between px-6 pt-6 pb-4 reveal" style="--i: 0">
        <MainLogo class="w-20 text-light" />
        <button class="w-9 h-9 grid place-items-center rounded-full bg-button hover:bg-border transition-colors" aria-label="Close" @click="tipjar.open = false">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
      </div>

      <div class="overflow-y-auto px-6 grid gap-8 content-start py-2">
        <section class="grid gap-3 reveal" style="--i: 1">
          <span class="mono text-orange">What it is</span>
          <h2 class="text-[1.75rem] font-medium tracking-[-0.025em] leading-[1.1]">A four-track recorder for iPhone.</h2>
          <p class="text-[0.9375rem] leading-[1.6] max-[960px]:text-[0.8rem] text-ink-2">Arm a track, press record, play. Four tracks, fourteen effects, takes, sharing, a metronome and a tape machine&rsquo;s manners. No account, no tracking, and every feature free.</p>
        </section>

        <section class="grid gap-3 reveal" style="--i: 2">
          <span class="mono text-orange">Who makes it</span>
          <p class="text-[0.9375rem] leading-[1.6] max-[960px]:text-[0.8rem] text-ink-2">Just me, François, a developer and designer in Montréal for the past fifteen years, and a musician. I wanted a way to record a demo the moment an idea shows up, without an account, a setup or a session file to manage, so I built it. There is no company behind 4TRACK and every message you send is read by the person who wrote the code. More of my work is at <a href="https://frvncois.com" target="_blank" rel="noopener" class="text-light underline underline-offset-[3px]">frvncois.com</a>.</p>
        </section>

        <section class="grid gap-3 reveal" style="--i: 3">
          <span class="mono text-orange">The tip jar</span>
          <p class="text-[0.9375rem] leading-[1.6] max-[960px]:text-[0.8rem] text-ink-2">If the app earns a place in your pocket, a tip helps a lot: it pays for the developer account, the test devices and the hours. One-time or monthly, from the Info tab in the app. A tip unlocks nothing, and that is the point.</p>
          <ul class="grid gap-2 text-sm text-ink-2">
            <li class="flex items-start gap-3"><span class="mono-tiny text-orange pt-1">01</span>Open 4TRACK and go to the Info tab.</li>
            <li class="flex items-start gap-3"><span class="mono-tiny text-orange pt-1">02</span>Pick one time or monthly, then an amount.</li>
            <li class="flex items-start gap-3"><span class="mono-tiny text-orange pt-1">03</span>Confirm with the App Store. Monthly tips cancel any time from Apple&rsquo;s subscription page.</li>
          </ul>
        </section>

        <section class="grid gap-3 reveal" style="--i: 4">
          <span class="mono text-orange">Contact</span>
          <p class="text-[0.9375rem] leading-[1.6] max-[960px]:text-[0.8rem] text-ink-2">Bugs, ideas, songs. <a :href="`mailto:${SUPPORT_EMAIL}?subject=4TRACK`" class="text-light underline underline-offset-[3px]">{{ SUPPORT_EMAIL }}</a></p>
        </section>
      </div>

      <div class="flex flex-wrap gap-2 px-6 py-6 border-t border-rule reveal" style="--i: 5">
        <a class="btn btn-primary" :href="APP_STORE">Get the app <ArrowIcon /></a>
        <a class="btn btn-ghost" :href="`mailto:${SUPPORT_EMAIL}?subject=4TRACK`">Say hello</a>
      </div>
    </div>
  </div>
  </Transition>
</template>

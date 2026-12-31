<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import Lenis from 'lenis'
import DocSidebar from '@/components/doc/DocSidebar.vue'
import CommandPalette from '@/components/doc/CommandPalette.vue'
import TipJarPanel from '@/components/doc/TipJarPanel.vue'
import PhoneStage from '@/components/doc/PhoneStage.vue'
import MainLogo from '@/assets/MainLogo.vue'
import { stage } from '@/stage'
import { isPlain } from '@/guide'
import { scroller } from '@/scroll'
import { palette } from '@/search'

const menu = ref(false)
const route = useRoute()
watch(() => route.fullPath, () => (menu.value = false))

/* Where the phone sits on each page: left of the guide decks, right of the
   home story, nowhere on text pages. When the side changes, the phone glides
   across while the old page slides out behind it and the new one slides in
   from the other edge. */
type Layout = 'left' | 'right' | 'none'
const layoutOf = (r: typeof route): Layout =>
  r.name === 'home' ? 'right' : r.name === 'topic' && !isPlain(String(r.params.id)) ? 'left' : 'none'
const pageTransition = ref('page-fade')
const gliding = ref(false)
watch(() => `${String(route.name)}|${route.fullPath}`, () => {
  const next = layoutOf(route)
  const prev = stage.visible ? stage.side : 'none'
  pageTransition.value = next !== 'none' && prev !== 'none' && next !== prev ? `page-${next}` : 'page-fade'
  if (next !== 'none') { stage.side = next; stage.lift = 0 }
  stage.visible = next !== 'none'
  // The lift animates only while a page change is under way; on a page it follows the scroll directly.
  if (prev !== 'none') { gliding.value = true; clearTimeout(glideTimer); glideTimer = window.setTimeout(() => (gliding.value = false), 950) }
}, { immediate: true })
let glideTimer = 0

/* The leaving page is pinned where it is, so the scroll reset for the next
   page does not yank it while it fades. */
function pinLeaving(el: Element) {
  const e = el as HTMLElement
  const r = e.getBoundingClientRect()
  Object.assign(e.style, { position: 'fixed', top: `${r.top}px`, left: `${r.left}px`, width: `${r.width}px`, zIndex: '1', pointerEvents: 'none' })
}

/* Smooth scrolling. The topic decks swap a screen per viewport, so an eased
   wheel makes each step feel like a page turn rather than a jump. */
let lenis: Lenis | null = null
let raf = 0
onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  lenis = new Lenis({ duration: 1.1, smoothWheel: true, lerp: 0.09 })
  scroller.lenis = lenis
  const loop = (t: number) => { lenis?.raf(t); raf = requestAnimationFrame(loop) }
  raf = requestAnimationFrame(loop)
})
onBeforeUnmount(() => { cancelAnimationFrame(raf); lenis?.destroy(); lenis = null; scroller.lenis = null })
</script>

<template>
  <div class="min-h-screen">
    <!-- Small screens: a top bar with the menu button -->
    <header class="hidden max-[960px]:flex sticky top-0 z-40 h-[60px] items-center justify-between px-5 bg-surface border-b border-rule">
      <RouterLink class="w-20 text-light" to="/" aria-label="4TRACK guide, home"><MainLogo /></RouterLink>
      <div class="flex items-center gap-2">
        <button class="w-9 h-9 grid place-items-center bg-button border border-border rounded-lg text-light" aria-label="Search the guide" @click="palette.open = true">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4" /></svg>
        </button>
        <button class="w-9 h-9 grid gap-1 content-center justify-items-center bg-button border border-border rounded-lg" :aria-expanded="menu" aria-label="Menu" @click="menu = !menu">
          <span class="w-3.5 h-px bg-light" /><span class="w-3.5 h-px bg-light" /><span class="w-3.5 h-px bg-light" />
        </button>
      </div>
    </header>

    <DocSidebar
      class="fixed inset-y-0 left-0 w-side z-30 max-[960px]:top-[60px] max-[960px]:transition-transform max-[960px]:duration-300"
      :class="menu ? '' : 'max-[960px]:-translate-x-full'"
    />
    <button v-if="menu" class="hidden max-[960px]:block fixed inset-x-0 top-[60px] bottom-0 z-20 bg-black/50" aria-label="Close menu" @click="menu = false" />

    <div class="ml-side border-l border-rule min-h-screen bg-bg max-[960px]:ml-0 max-[960px]:border-l-0">
      <!-- One phone for the whole site. Pages only move its camera and pick its side. -->
      <aside
        v-show="stage.visible"
        class="stage-aside fixed top-0 bottom-0 left-side w-[calc((100vw-var(--spacing-side))/2)] z-10 pointer-events-none max-[960px]:left-0 max-[960px]:w-screen max-[960px]:top-[60px] max-[960px]:h-[42vh] max-[960px]:bottom-auto"
        :data-side="stage.side"
      >
        <!-- The phone sits in a rounded card inset from the column; the lift moves the card with its section. -->
        <div class="stage-lift absolute inset-0" :class="{ glide: gliding }" :style="{ '--lift': `${stage.lift}px` }">
          <div class="grad absolute inset-4 rounded-[20px] overflow-hidden max-[960px]:[&_.stage]:[--k:0.62]"><PhoneStage :shot="stage.shot" /></div>
        </div>
      </aside>
      <RouterView v-slot="{ Component }">
        <Transition :name="pageTransition" mode="out-in" @before-leave="pinLeaving">
          <component :is="Component" :key="route.name === 'topic' ? String(route.params.id) : String(route.name)" />
        </Transition>
      </RouterView>
    </div>
    <CommandPalette />
    <TipJarPanel />
  </div>
</template>

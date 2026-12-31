<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { TOPICS, topicById, isPlain } from '@/guide'
import { splash, type Shot } from '@/scenes'
import { stage } from '@/stage'
import { scrollTo } from '@/scroll'
import ArrowIcon from '@/components/doc/ArrowIcon.vue'
import SiteFooter from '@/components/SiteFooter.vue'
import { LEGAL_UPDATED } from '@/content'

/**
 * A topic is a deck. The page scrolls one viewport per slide, but what you see
 * is pinned: the phone on the left (drawn by the app shell), the current slide
 * on the right. A new slide rises in as the old one lifts away.
 */
const route = useRoute()
const topic = computed(() => topicById(String(route.params.id)))
const plain = computed(() => isPlain(String(route.params.id)))
const index = computed(() => TOPICS.findIndex((t) => t.id === route.params.id))
const prev = computed(() => (index.value > 0 ? TOPICS[index.value - 1] : null))
const next = computed(() => (index.value < TOPICS.length - 1 ? TOPICS[index.value + 1] : null))

const slides = computed(() => topic.value?.slides ?? [])
const count = computed(() => slides.value.length + 2)
const current = ref(0)
const direction = ref<1 | -1>(1)

const shot = computed<Shot>(() => {
  if (current.value === 0) return slides.value[0]?.shot ?? splash
  return slides.value[Math.min(current.value, slides.value.length) - 1]?.shot ?? splash
})
watch(shot, (v) => (stage.shot = v), { immediate: true })

const track = ref<HTMLElement | null>(null)
const slideTop = (i: number) => (track.value?.offsetTop ?? 0) + i * window.innerHeight

/** Move the deck to slide `i`: one eased scroll, locked so nothing else can nudge it. */
let moving = false
function go(i: number) {
  const target = Math.max(0, Math.min(count.value - 1, i))
  const id = slides.value[target - 1]?.id
  history.replaceState(history.state, '', id ? `#${id}` : location.pathname)
  if (moving && target === current.value) return
  moving = true
  direction.value = target > current.value ? 1 : -1
  current.value = target
  scrollTo(slideTop(target), { duration: 0.9, onDone: () => { moving = false } })
}

/* The wheel steps one slide per gesture. Deltas inside a gesture are swallowed
   until it ends, so a long flick cannot skip a slide. */
let wheelAcc = 0
let wheelIdle: number | undefined
function onWheel(e: WheelEvent) {
  if (plain.value) return
  e.preventDefault()
  if (moving) return
  wheelAcc += e.deltaY
  clearTimeout(wheelIdle)
  wheelIdle = window.setTimeout(() => (wheelAcc = 0), 160)
  if (Math.abs(wheelAcc) < 40) return
  const dir = wheelAcc > 0 ? 1 : -1
  wheelAcc = 0
  go(current.value + dir)
}

function onKey(e: KeyboardEvent) {
  if (plain.value) return
  if (['ArrowDown', 'PageDown', ' '].includes(e.key)) { e.preventDefault(); go(current.value + 1) }
  if (['ArrowUp', 'PageUp'].includes(e.key)) { e.preventDefault(); go(current.value - 1) }
}

/* Touch and drag scrolling stay native; when they stop, settle on the nearest slide. */
let settle: number | undefined
function onScroll() {
  const el = track.value
  if (!el || moving) return
  const top = -el.getBoundingClientRect().top
  const i = Math.max(0, Math.min(count.value - 1, Math.round(top / window.innerHeight)))
  if (i !== current.value) { direction.value = i > current.value ? 1 : -1; current.value = i }
  clearTimeout(settle)
  settle = window.setTimeout(() => {
    if (moving) return
    const off = Math.abs(top - i * window.innerHeight)
    if (off > 2) go(i)
  }, 140)
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('wheel', onWheel, { passive: false })
  window.addEventListener('keydown', onKey)
  window.addEventListener('resize', onScroll)
  nextTick(() => { onScroll(); jumpTo(route.hash) })
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('wheel', onWheel)
  window.removeEventListener('keydown', onKey)
  window.removeEventListener('resize', onScroll)
})
watch(() => route.params.id, () => { current.value = 0; nextTick(onScroll) })

watch(() => route.hash, (h) => jumpTo(h))
watch(() => route.params.id, () => nextTick(() => jumpTo(route.hash)))
function jumpTo(h: string) {
  if (!h) return
  const i = slides.value.findIndex((s) => s.id === h.slice(1))
  if (i < 0) return
  nextTick(() => { moving = false; go(i + 1) })
}

const slide = computed(() => slides.value[current.value - 1])
watch(slide, (sl) => (stage.slide = sl?.id ?? null), { immediate: true })
onBeforeUnmount(() => (stage.slide = null))
const slideN = computed(() => `${topic.value?.n}.${String(current.value).padStart(2, '0')}`)

const TITLE = 'text-[clamp(1.875rem,3vw,2.75rem)] font-medium tracking-[-0.025em] leading-[1.05] text-light mb-2'
const BIG = 'text-[clamp(2.5rem,4.2vw,4rem)] font-medium tracking-[-0.025em] leading-[1.05] text-light mb-2'
const LEDE = 'text-[clamp(1.125rem,1.6vw,1.375rem)] leading-[1.4] text-ink-2 max-w-[40ch] max-[960px]:text-[0.9rem] max-[960px]:leading-[1.5]'
</script>

<template>
  <!-- Text pages: Troubleshooting (same template as Legal) -->
  <main v-if="topic && plain" :key="topic.id" class="min-h-screen">
    <header class="mx-pad pt-[clamp(3rem,8vh,5rem)] grid gap-3 pb-8 border-b border-rule">
      <span class="mono text-orange">Help · Updated {{ LEGAL_UPDATED }}</span>
      <h1 class="text-[clamp(2.25rem,4vw,3.5rem)] font-medium tracking-[-0.025em] leading-[1.02] text-light">{{ topic.title }}</h1>
      <p class="text-[clamp(1.125rem,1.6vw,1.375rem)] leading-[1.4] text-ink-2 max-w-[48ch]">{{ topic.lede }}</p>
    </header>
    <article class="legal-body">
      <template v-for="sl in topic.slides" :key="sl.id">
        <h2 :id="sl.id">{{ sl.title }}</h2>
        <p v-for="(p, k) in sl.text" :key="k">{{ p }}</p>
      </template>
    </article>
    <SiteFooter />
  </main>

  <!-- Decks -->
  <main v-else-if="topic" :key="topic.id">
    <div ref="track" class="relative" :style="{ height: `calc(${count} * 100vh)` }">
      <div class="sticky top-0 h-screen h-dvh grid grid-cols-2 overflow-hidden max-[960px]:grid-cols-1 max-[960px]:grid-rows-[42vh_1fr] max-[960px]:top-[60px] max-[960px]:h-[calc(100dvh-60px)]">
        <!-- The phone is drawn by the app shell in the left half; this is its seat. -->
        <div />

        <div class="relative grid items-center pl-[clamp(2rem,4.5vw,4.5rem)] pr-[clamp(2rem,5vw,5.5rem)] max-[960px]:px-5 max-[960px]:pt-6 max-[960px]:pb-10 max-[960px]:overflow-y-auto max-[960px]:items-start">
          <Transition :name="direction > 0 ? 'rise' : 'sink'" mode="out-in">
            <section v-if="current === 0" key="head" class="grid gap-5 content-center max-w-[52ch]">
              <span class="mono text-orange">{{ topic.n }}</span>
              <h1 :class="BIG">{{ topic.title }}</h1>
              <p :class="LEDE">{{ topic.lede }}</p>
              <button class="btn justify-self-start mt-6" @click="go(1)">Start <ArrowIcon /></button>
            </section>

            <section v-else-if="current === count - 1" key="pager" class="grid gap-5 content-center max-w-[52ch]">
              <template v-if="next">
                <span class="mono text-orange">Next · {{ next.n }}</span>
                <RouterLink :to="`/docs/${next.id}`" :class="BIG" class="hover:text-orange">{{ next.title }}</RouterLink>
                <p :class="LEDE">{{ next.lede }}</p>
                <RouterLink :to="`/docs/${next.id}`" class="btn btn-primary justify-self-start mt-4">Next section <ArrowIcon /></RouterLink>
              </template>
              <template v-else>
                <span class="mono text-orange">That&rsquo;s the guide</span>
                <RouterLink to="/" :class="BIG" class="hover:text-orange">Back to the start</RouterLink>
                <RouterLink to="/" class="btn btn-primary justify-self-start mt-4">Back to the start <ArrowIcon /></RouterLink>
              </template>
              <RouterLink v-if="prev" :to="`/docs/${prev.id}`" class="mono text-ink-3 mt-10 hover:text-light inline-flex items-center gap-2"><ArrowIcon class="rotate-180" /> {{ prev.n }} {{ prev.title }}</RouterLink>
            </section>

            <section v-else :key="current" class="grid gap-5 content-center max-w-[52ch]">
              <span class="mono text-orange">{{ slideN }}</span>
              <h2 :class="TITLE">{{ slide!.title }}</h2>
              <p v-for="(p, k) in slide!.text" :key="k" class="prose-body text-ink-2 first-of-type:text-light">{{ p }}</p>
              <button class="btn justify-self-start mt-4" @click="go(current + 1)">Next <ArrowIcon /></button>
            </section>
          </Transition>

          <div class="absolute right-5 top-1/2 -translate-y-1/2 grid gap-1.5 max-[960px]:hidden" aria-hidden="true">
            <span
              v-for="i in count" :key="i"
              class="w-1 h-1 rounded-full transition-[background,height] duration-300"
              :class="i - 1 === current ? 'h-[18px] rounded-sm bg-orange' : i - 1 < current ? 'bg-light/40' : 'bg-light/[0.18]'"
            />
          </div>
        </div>
      </div>
    </div>
  </main>

  <main v-else class="px-8 py-[20vh] grid gap-5 justify-items-start">
    <p class="text-xl text-light">That page isn&rsquo;t in the guide.</p>
    <RouterLink class="btn" to="/">Back to the contents <ArrowIcon /></RouterLink>
  </main>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import TapeMachine from '@/assets/TapeMachine.vue'
import MainLogo from '@/assets/MainLogo.vue'
import SiteFooter from '@/components/SiteFooter.vue'
import ArrowIcon from '@/components/doc/ArrowIcon.vue'
import { tipjar } from '@/tipjar'
import { useRoute } from 'vue-router'
import { stage } from '@/stage'
import { CX, splash, studio, sheet, lanes, type Shot } from '@/scenes'
import { APP_STORE, SUPPORT_EMAIL, IOS_MIN, MAX_SESSION } from '@/content'

const FACTS = ['Every feature free', 'No account', 'No tracking', 'Four tracks', `${MAX_SESSION} a session`, 'Fourteen effects', 'Takes and sharing', `${IOS_MIN} and later`]

/**
 * The story: someone opening the app, recording, shaping and sharing. The
 * phone is pinned beside a column of slides. Scroll position drives it
 * continuously: the camera glides between one slide's shot and the next, the
 * screen switches as a slide takes the middle of the viewport, and the phase
 * inside a slide (`t`) moves the playhead while recording.
 */
interface Slide { k: string; title: string; text: string; shot: Shot; hero?: boolean }
const SLIDES: Slide[] = [
  // The first slide is the pitch: a kicker top left, the title in the middle, one line at the bottom.
  { k: 'Free 4-track recorder for iPhone', title: 'Capture ideas fast.\nShape your sound.', text: '4TRACK gives you a clean, distraction-free multitrack studio right in your pocket.', shot: studio({ scene: 'demo', z: 1.05, rx: 6, ry: 18, rz: 2 }), hero: true },
  { k: 'Record', title: 'Arm a track, press record, play.', text: 'Every take is an overdub: the other tracks play while you record, and the app corrects the headphone delay so what you played lands where you played it. Then hold the region to crop, fade, reverse or cut it.', shot: lanes({ transport: 'recording', armed: 2, y: 440, z: 1.4, rx: 2, ry: 10, rz: 1 }) },
  { k: 'Shape and share', title: 'Fourteen effects. One tap to bounce.', text: 'Six inserts a track, EQ, volume and pan, each with a drawable automation lane. Bounce the session to a stereo mix, or pack the whole take into one file a bandmate opens as a session.', shot: sheet('fx', { x: 201, y: 540, z: 1.3, rx: 4, ry: 14, rz: 2 }) },
]

/* The hero plays by itself while it is in view: a take is recorded on track 1, then held,
   cropped, faded and reversed, given an effect and an automation curve, mixed and EQ'd,
   bounced, and finally the session is imported into and shared. Each step holds for `dur`
   seconds; `t` ramps 0…1 across a step so the playhead runs while recording. `cam` moves
   the camera for that step; it eases there on its own. The loop restarts after the last step. */
interface Step { dur: number; state: Partial<Shot>; cam?: Partial<Pick<Shot, 'x' | 'y' | 'z'>> }
const R = { recorded: true } as const
const RR = { recorded: true, reversed: true } as const
const CAM_TRACK = { x: CX, y: 300, z: 1.5 }, CAM_SHEET = { x: CX, y: 600, z: 1.3 }, CAM_MENU = { x: 280, y: 330, z: 1.4 }
const DEMO: Step[] = [
  { dur: 1.0, state: {} },
  { dur: 1.0, state: { armed: 1 } },
  { dur: 3.2, state: { armed: 1, transport: 'recording' } },
  { dur: 1.4, state: { ...R, overlay: 'processing' } },
  { dur: 1.6, state: { ...R, tip: true } },
  { dur: 1.2, state: { ...R, selected: 1 }, cam: CAM_TRACK },
  { dur: 2.2, state: { ...R, overlay: 'regionMenu' }, cam: { x: CX, y: 380, z: 1.3 } },
  { dur: 2.2, state: { ...R, overlay: 'crop' }, cam: CAM_TRACK },
  { dur: 2.2, state: { ...R, overlay: 'fade' }, cam: CAM_TRACK },
  { dur: 1.4, state: { ...R, overlay: 'regionMenu' }, cam: { x: CX, y: 380, z: 1.3 } },
  { dur: 1.6, state: { ...RR, selected: 1 }, cam: CAM_TRACK },
  { dur: 1.4, state: { ...RR, selected: 1, toast: 'Region copied' }, cam: CAM_TRACK },
  { dur: 2.8, state: { ...RR, overlay: 'fx' }, cam: CAM_SHEET },
  { dur: 2.6, state: { ...RR, automation: true }, cam: CAM_TRACK },
  { dur: 2.4, state: { ...RR, overlay: 'vol' }, cam: { x: CX, y: 560, z: 1.3 } },
  { dur: 2.6, state: { ...RR, overlay: 'eq' }, cam: { x: CX, y: 640, z: 1.35 } },
  { dur: 1.8, state: { ...RR, overlay: 'studioMenu' }, cam: CAM_MENU },
  { dur: 2.4, state: { ...RR, overlay: 'bouncing' } },
  { dur: 2.2, state: { ...RR, overlay: 'exportDone' } },
  { dur: 1.4, state: { ...RR, overlay: 'studioMenu' }, cam: CAM_MENU },
  { dur: 2.8, state: { ...RR, overlay: 'import' }, cam: { x: CX, y: 560, z: 1.3 } },
  { dur: 1.4, state: { ...RR, overlay: 'studioMenu' }, cam: CAM_MENU },
  { dur: 1.6, state: { ...RR, overlay: 'packing' } },
  { dur: 2.6, state: { ...RR, overlay: 'share' }, cam: { x: CX, y: 640, z: 1.3 } },
  { dur: 1.4, state: { ...RR } },
]
const DEMO_LEN = DEMO.reduce((a, s) => a + s.dur, 0)
const BLANK: Partial<Shot> = { scene: 'demo', overlay: 'none', armed: null, selected: null, automation: false, transport: 'idle', recorded: false, reversed: false, toast: undefined, tip: false }
function demo(elapsed: number): { state: Partial<Shot>; cam?: Step['cam'] } {
  let u = elapsed % DEMO_LEN
  for (const step of DEMO) {
    if (u < step.dur) return { state: { ...BLANK, ...step.state, t: u / step.dur }, cam: step.cam }
    u -= step.dur
  }
  return { state: BLANK }
}

/* Scroll → shot. `q` runs 0…N across the column: the integer part is the slide
   in the middle of the viewport, the fraction its phase. The camera is mixed
   between the two nearest shots so it is already on its way before the text
   changes, and a little scroll-velocity sway keeps the phone alive. */
const route = useRoute()
const col = ref<HTMLElement | null>(null)
const story = ref<HTMLElement | null>(null)
const screen = ref<HTMLElement | null>(null)
/* On phones the story is a deck: the section is N screens tall, a sticky screen holds the phone on
   top and the current slide's text beneath it, and the page scroll picks the slide. */
const mobile = ref(window.innerWidth <= 960)
const onResize = () => (mobile.value = window.innerWidth <= 960)
const cur = ref(0)
const shot = ref<Shot>({ ...splash, t: 0 })
watch(shot, (v) => (stage.shot = v), { immediate: true })
const smooth = (u: number) => u * u * (3 - 2 * u)
const mix = (a: number, b: number, u: number) => a + (b - a) * u
tipjar.shown = window.scrollY > window.innerHeight * 0.8 // no flash of the pill before the first frame
let lastY = 0, sway = 0, raf = 0, t0 = 0
function update(elapsed: number) {
  // The tip jar pill rises in once the first story has scrolled past.
  tipjar.shown = window.scrollY > window.innerHeight * 0.8
  const n = SLIDES.length
  const mid = window.innerHeight * 0.5
  let q = 0
  const sr = story.value?.getBoundingClientRect()
  if (mobile.value) {
    // Phones: progress through the N-screen track; each screen of scroll is one slide.
    if (sr) q = Math.max(0, Math.min(n - 0.001, (60 - sr.top) / window.innerHeight))
    cur.value = Math.floor(q)
    // The stage sits under the 60px header; it follows the sticky screen up once the track ends.
    const scr = screen.value?.getBoundingClientRect()
    if (scr && route.name === 'home') stage.lift = Math.min(0, scr.top - 60)
  } else {
    const slides = col.value?.querySelectorAll<HTMLElement>('[data-i]') ?? []
    slides.forEach((s, i) => {
      const r = s.getBoundingClientRect()
      if (r.top <= mid) q = i + Math.min(1, (mid - r.top) / r.height)
    })
    // The shared phone is fixed; lifting it keeps it inside the story section as that scrolls by.
    if (sr && route.name === 'home') stage.lift = sr.top > 0 ? sr.top : Math.min(0, sr.bottom - window.innerHeight)
  }
  const i = Math.floor(q)
  const c = q - 0.5
  const ci = Math.max(0, Math.min(n - 2, Math.floor(c)))
  const u = Math.max(0, Math.min(1, c - ci))
  const A = SLIDES[ci]!.shot, B = SLIDES[ci + 1]!.shot
  const w = smooth(u)
  const base = SLIDES[Math.min(n - 1, i)]!.shot
  shot.value = {
    ...base,
    t: q - i,
    x: mix(A.x, B.x, w), y: mix(A.y, B.y, w), z: mix(A.z, B.z, w),
    rx: mix(A.rx ?? 0, B.rx ?? 0, w) + sway * 0.3,
    ry: mix(A.ry ?? 0, B.ry ?? 0, w) + sway,
    rz: mix(A.rz ?? 0, B.rz ?? 0, w),
  }
  // The hero's own script, while that slide holds the middle of the viewport.
  if (i === 0) {
    const d = demo(elapsed)
    Object.assign(shot.value, d.state)
    if (q < 0.8 && d.cam) Object.assign(shot.value, d.cam)
  }
}
function tick() {
  const y = window.scrollY
  sway = Math.max(-5, Math.min(5, sway * 0.9 + (y - lastY) * 0.03))
  lastY = y
  update((performance.now() - t0) / 1000)
  raf = requestAnimationFrame(tick)
}
onMounted(() => { lastY = window.scrollY; t0 = performance.now(); window.addEventListener('resize', onResize); raf = requestAnimationFrame(tick) })
onBeforeUnmount(() => { cancelAnimationFrame(raf); window.removeEventListener('resize', onResize); tipjar.shown = true; stage.lift = 0 })

const H2 = 'text-[clamp(1.75rem,3vw,2.75rem)] font-medium tracking-[-0.025em] leading-[1.05] text-light'
const P = 'prose-body text-ink-2'
</script>

<template>
  <main>
    <!-- Stories: pinned phone, scrolling slides ---------------------------- -->
    <!-- Phones: an N-screen track with a sticky screen; the phone on top, one slide's text beneath. -->
    <section v-if="mobile" ref="story" class="relative" :style="{ height: `${SLIDES.length * 100}vh` }">
      <div ref="screen" class="sticky top-[60px] h-[calc(100dvh-60px)] grid grid-rows-[42vh_1fr] overflow-hidden">
        <div />
        <div class="relative px-5 pt-5 pb-8 overflow-y-auto">
          <Transition name="rise" mode="out-in">
            <article :key="cur" class="grid gap-3 content-start">
              <span class="mono text-orange">{{ SLIDES[cur]!.k }}</span>
              <h2 :class="[H2, SLIDES[cur]!.hero && 'whitespace-pre-line']">{{ SLIDES[cur]!.title }}</h2>
              <p :class="P">{{ SLIDES[cur]!.text }}</p>
              <ul v-if="SLIDES[cur]!.hero" class="flex flex-wrap gap-1.5 pt-1" aria-label="At a glance">
                <li v-for="f in FACTS" :key="f" class="inline-flex items-center gap-1.5 h-7 px-3 rounded-full border border-rule-strong mono-tiny text-ink-2"><span class="w-1 h-1 rounded-full bg-orange" aria-hidden="true" />{{ f }}</li>
              </ul>
            </article>
          </Transition>
        </div>
      </div>
    </section>

    <section v-else ref="story" class="grid grid-cols-2">
      <!-- Text on the left; the phone is drawn by the app shell in the right half, this is its seat. -->
      <div class="order-2" />
      <div ref="col" class="px-[clamp(2rem,5vw,5.5rem)] order-1">
        <article
          v-for="(s, i) in SLIDES" :key="i" :data-i="i"
          class="min-h-screen grid max-w-[46ch] py-16"
          :class="s.hero ? 'content-between' : 'content-center gap-5'"
        >
          <span class="mono text-orange">{{ s.k }}</span>
          <h2 :class="[H2, s.hero && 'whitespace-pre-line']">{{ s.title }}</h2>
          <div v-if="s.hero" class="grid gap-5">
            <p :class="P">{{ s.text }}</p>
            <ul class="flex flex-wrap gap-2" aria-label="At a glance">
              <li v-for="f in FACTS" :key="f" class="inline-flex items-center gap-2 h-8 px-3.5 rounded-full border border-rule-strong mono-tiny text-ink-2"><span class="w-1 h-1 rounded-full bg-orange" aria-hidden="true" />{{ f }}</li>
            </ul>
          </div>
          <p v-else :class="P">{{ s.text }}</p>
        </article>
      </div>
    </section>

    <!-- Facts marquee ---------------------------------------------------- -->
    <div class="border-y border-rule bg-surface overflow-hidden py-4 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]" aria-label="At a glance">
      <div class="flex w-max animate-marquee motion-reduce:animate-none">
        <ul v-for="n in 2" :key="n" class="flex shrink-0" :aria-hidden="n === 2">
          <li v-for="f in FACTS" :key="f" class="mono text-ink-2 flex items-center gap-3 pr-10"><span class="w-1 h-1 rounded-full bg-orange" aria-hidden="true" />{{ f }}</li>
        </ul>
      </div>
    </div>

    <!-- One person ------------------------------------------------------- -->
    <section class="relative overflow-hidden border-y border-rule bg-surface">
      <div class="absolute -right-[12%] -top-[30%] w-[64%] text-light/[0.05] pointer-events-none [&_svg]:w-full [&_svg]:h-auto" aria-hidden="true"><TapeMachine /></div>
      <div class="relative px-pad py-[clamp(4rem,9vw,7rem)] grid gap-14">
        <div class="grid grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] gap-x-pad gap-y-8 items-end max-[960px]:grid-cols-1">
          <h2 class="text-[clamp(2.5rem,4.8vw,4.5rem)] font-medium tracking-[-0.03em] leading-[0.96] text-light">No account.<br />No tracking.<br />Free forever.</h2>
          <p class="text-[clamp(1.125rem,1.5vw,1.3125rem)] leading-[1.5] max-[960px]:text-[0.8rem] max-[960px]:leading-[1.6] text-ink-2 max-w-[40ch]">4TRACK is made by one person in Montréal. There is no Pro tier, no trial and nothing to unlock. Every effect, every EQ band, takes and sharing are yours on day one, and nothing you record leaves your phone unless you send it.</p>
        </div>
        <ul class="grid grid-cols-3 gap-x-pad gap-y-8 max-[760px]:grid-cols-1">
          <li class="grid gap-3 pt-5 border-t border-rule-strong"><span class="mono text-orange">01</span><b class="text-lg font-medium text-light">No account</b><p class="text-sm leading-[1.6] text-ink-2">Open the app and record. There is nothing to sign up for, nothing to sign in to, and nothing to sync.</p></li>
          <li class="grid gap-3 pt-5 border-t border-rule-strong"><span class="mono text-orange">02</span><b class="text-lg font-medium text-light">No tracking</b><p class="text-sm leading-[1.6] text-ink-2">No analytics, no advertising identifier, no third-party SDK. The app has no servers of its own and never uploads anything by itself.</p></li>
          <li class="grid gap-3 pt-5 border-t border-rule-strong"><span class="mono text-orange">03</span><b class="text-lg font-medium text-light">Free forever</b><p class="text-sm leading-[1.6] text-ink-2">Every feature, for everyone, now and in every update. If the app earns a place in your pocket, there is a tip jar on the Info tab. A tip changes nothing in the app.</p></li>
        </ul>
        <div class="flex flex-wrap gap-2">
          <button type="button" class="btn" @click="tipjar.open = true">About the tip jar <ArrowIcon /></button>
          <a class="btn btn-ghost" :href="`mailto:${SUPPORT_EMAIL}?subject=4TRACK`">Say hello</a>
        </div>
      </div>
    </section>

    <!-- Close ------------------------------------------------------------ -->
    <section class="grad grid place-items-center text-center m-pad rounded-[32px] px-pad py-[clamp(6rem,14vw,11rem)]">
      <div class="grid gap-8 justify-items-center max-w-[900px]">
        <h2 class="text-[clamp(2.5rem,5.5vw,5.5rem)] font-medium tracking-[-0.035em] leading-[0.95] text-light text-balance">Four tracks.<br />Nothing to sign up for.</h2>
        <a class="btn btn-primary" :href="APP_STORE">Download on the App Store <ArrowIcon /></a>
      </div>
    </section>

    <SiteFooter />
  </main>
</template>

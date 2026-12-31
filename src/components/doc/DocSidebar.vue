<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import MainLogo from '@/assets/MainLogo.vue'
import TapeMachine from '@/assets/TapeMachine.vue'
import { APP_STORE, IOS_MIN } from '@/content'
import { GROUPS, TOPICS, type Topic } from '@/guide'
import { palette } from '@/search'
import { stage } from '@/stage'
import ArrowIcon from '@/components/doc/ArrowIcon.vue'

const route = useRoute()
const current = computed(() => (route.name === 'topic' ? String(route.params.id) : null))

/** The one topic showing its slides. It follows the route; a tap can open another or close it. */
const open = ref<string | null>(current.value)
watch(current, (id) => { if (id) open.value = id })
function toggle(id: string) { open.value = open.value === id ? null : id }

const byId: Record<string, Topic> = Object.fromEntries(TOPICS.map((t) => [t.id, t]))
function topic(id: string): Topic { return byId[id] ?? TOPICS[0]! }
</script>

<template>
  <aside class="flex flex-col bg-surface overflow-y-auto">
    <div class="shrink-0">
      <div class="flex items-center justify-between px-5 pt-6 pb-[1.375rem] max-[960px]:hidden">
        <RouterLink class="block w-[88px] text-light" to="/" aria-label="4TRACK guide, home"><MainLogo /></RouterLink>
        <button class="w-8 h-8 grid place-items-center rounded-lg text-ink-3 hover:text-light hover:bg-button transition-colors" aria-label="Search the guide (⌘K)" @click="palette.open = true">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4" /></svg>
        </button>
      </div>

      <nav class="border-t border-rule" aria-label="Guide">
        <div v-for="g in GROUPS" :key="g.id" class="py-3" :class="g.plain ? 'grid' : 'pb-2 border-b border-rule'">
          <p v-if="!g.plain" class="mono-tiny px-5 pb-1.5 text-ink-3">{{ g.title }}</p>

          <RouterLink
            v-if="g.id === 'start'" to="/"
            class="flex items-baseline gap-2.5 px-5 py-[0.45rem] transition-colors hover:text-light"
            :class="route.name === 'home' ? 'text-light' : 'text-accent'"
          >
            <span class="mono-tiny min-w-[1.6em]" :class="route.name === 'home' ? 'text-orange' : 'text-ink-3'">00</span>
            <span class="text-[0.8125rem] leading-[1.35] whitespace-nowrap">Home</span>
          </RouterLink>

          <div v-if="g.plain" class="flex flex-wrap items-center gap-x-2 px-5 py-1.5">
            <template v-for="(id, i) in g.topics" :key="id">
              <span v-if="i > 0" class="mono-tiny text-ink-3" aria-hidden="true">·</span>
              <RouterLink
                :to="`/docs/${id}`"
                class="mono-tiny transition-colors hover:text-light"
                :class="current === id ? 'text-light' : 'text-ink-3'"
              >{{ topic(id).title }}</RouterLink>
            </template>
            <span class="mono-tiny text-ink-3" aria-hidden="true">·</span>
            <RouterLink to="/privacy" class="mono-tiny transition-colors hover:text-light" :class="['privacy', 'terms', 'tips'].includes(String(route.name)) ? 'text-light' : 'text-ink-3'">Legal</RouterLink>
          </div>

          <div v-for="id in g.plain ? [] : g.topics" :key="id">
            <div class="flex items-center">
              <!-- On the topic you are already reading, the title folds the list instead of reloading the page. -->
              <RouterLink
                :to="`/docs/${id}`"
                class="flex-1 flex items-baseline gap-2.5 px-5 py-[0.45rem] transition-colors hover:text-light"
                :class="current === id ? 'text-light' : 'text-accent'"
                @click="current === id && toggle(id)"
              >
                <span class="mono-tiny min-w-[1.6em]" :class="current === id ? 'text-orange' : 'text-ink-3'">{{ topic(id).n }}</span>
                <span class="text-[0.8125rem] leading-[1.35] whitespace-nowrap">{{ topic(id).title }}</span>
              </RouterLink>
              <button
                class="w-8 h-8 mr-3 grid place-items-center text-ink-3 transition-[transform,color] duration-300 ease-out-soft hover:text-light"
                :class="{ 'rotate-180': open === id }"
                :aria-expanded="open === id"
                :aria-label="`Sections of ${topic(id).title}`"
                @click="toggle(id)"
              >
                <svg width="10" height="10" viewBox="0 0 12 12" fill="none"><path d="M2.5 4.5L6 8l3.5-3.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" /></svg>
              </button>
            </div>
            <!-- Grid-rows trick: 0fr → 1fr animates height without measuring it. -->
            <div class="grid transition-[grid-template-rows] duration-300 ease-out-soft" :class="open === id ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'" :inert="open !== id">
              <ul class="min-h-0 overflow-hidden grid gap-0.5 pr-5 pl-16 transition-[opacity,padding] duration-300" :class="open === id ? 'pt-0.5 pb-2.5 opacity-100' : 'opacity-0'">
                <li v-for="sl in topic(id).slides" :key="sl.id">
                <RouterLink
                  :to="`/docs/${id}#${sl.id}`"
                  class="flex items-center gap-2 py-[0.2rem] text-[0.8125rem] leading-[1.3] transition-colors hover:text-light"
                  :class="current === id && stage.slide === sl.id ? 'text-light' : 'text-ink-3'"
                >
                  <span class="w-1 h-1 rounded-full shrink-0 self-center -ml-3 mr-1 translate-y-px" :class="current === id && stage.slide === sl.id ? 'bg-orange' : 'bg-transparent'" />{{ sl.title }}
                </RouterLink>
              </li>
              </ul>
            </div>
          </div>
        </div>
      </nav>
    </div>

    <!-- Call to action: a plain surface, the reels, one line. Fills whatever is left under the nav. -->
    <div class="flex-1 min-h-[172px] p-4 pt-2">
      <a
        class="group relative block h-full overflow-hidden rounded-[20px] border border-border text-light transition-transform duration-300 ease-out-soft hover:scale-[1.01]"
        :href="APP_STORE" target="_blank" rel="noopener"
        aria-label="4TRACK on the App Store, opens in a new window"
      >
        <div class="absolute -right-[42%] -bottom-[18%] w-[135%] opacity-15 pointer-events-none transition-transform duration-700 ease-out-soft group-hover:-rotate-3 [&_svg]:w-full [&_svg]:h-auto" aria-hidden="true"><TapeMachine /></div>
        <div class="relative h-full grid content-between p-4">
          <span class="mono-tiny text-light/80">iPhone · Free</span>
          <div class="grid gap-3">
            <b class="text-[1.25rem] font-medium leading-[1.05] tracking-[-0.02em]">Four tracks.<br />In your pocket.</b>
            <span class="inline-flex items-center gap-2 mono text-light/90 group-hover:text-light transition-colors">App Store <ArrowIcon class="-rotate-45 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></span>
          </div>
        </div>
      </a>
    </div>
  </aside>
</template>

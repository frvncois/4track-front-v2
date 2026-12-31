<script setup lang="ts">
import Icon from './Icon.vue'
import MockCover from './MockCover.vue'
import MainLogo from '@/assets/MainLogo.vue'
import MockTabBar from './MockTabBar.vue'

defineProps<{ tab: 'sessions' | 'mixes' | 'info'; search?: boolean; banner?: boolean; menu?: boolean; tipJar?: boolean; mixMenu?: boolean }>()

/** What the grid holds, as on a real phone: a couple of folders, then sessions. */
const ITEMS = [
  { kind: 'folder', name: 'Band', count: 6 },
  { kind: 'folder', name: 'Ideas', count: 12 },
  { kind: 'session', name: 'Sunday Loop', meta: '4 TRACKS · 2:14' },
  { kind: 'session', name: 'Bridge sketch', meta: '2 TRACKS · 1:31' },
  { kind: 'session', name: 'Late night idea', meta: '3 TRACKS · 0:48' },
  { kind: 'session', name: 'Session #0007', meta: '1 TRACK · 3:02' },
] as const
const MIXES: [string, string][] = [['Sunday Loop — mix 3', '2:14'], ['Late night idea', '0:48'], ['Bridge sketch', '1:31'], ['Session #0007', '3:02']]

const TITLE = 'inline-flex items-center gap-2 font-mono text-[11px] font-medium'
const MENU = 'absolute w-[250px] bg-ios rounded-xl overflow-hidden shadow-[0_8px_24px_rgba(0,0,0,0.5)] font-[-apple-system,BlinkMacSystemFont,system-ui,sans-serif] text-[15px] text-white z-[4] [&>div]:flex [&>div]:justify-between [&>div]:items-center [&>div]:px-4 [&>div]:py-[11px] [&>div]:border-b-[0.5px] [&>div]:border-white/10 [&>div:last-child]:border-0'
const CARD = 'grid gap-2 p-3.5 rounded-xl bg-surface border border-border text-xs [&_b]:inline-flex [&_b]:items-center [&_b]:gap-1.5 [&_b]:text-[13px] [&_b]:font-semibold [&_small]:text-[11px] [&_small]:leading-[1.45] [&_small]:text-light/65'
</script>

<template>
  <div class="relative w-[402px] h-[874px] bg-bg overflow-hidden flex flex-col text-light">
    <div class="absolute inset-x-0 top-0 z-[3] flex justify-between pt-[18px] px-7 font-[-apple-system,system-ui,sans-serif] text-[15px] font-semibold"><span>9:41</span><span class="text-[11px] tracking-[1px]">●●● ᯤ ▮</span></div>
    <div class="grad h-[120px] grid place-items-end justify-items-center pb-3.5 shrink-0"><MainLogo class="w-[92px] text-light" /></div>

    <!-- Sessions -->
    <template v-if="tab === 'sessions'">
      <div class="flex items-center justify-between pt-[22px] px-4 pb-3.5">
        <span :class="TITLE"><i class="w-[3px] h-[3px] rounded-full bg-light" />SESSIONS</span>
        <div class="flex items-center gap-2.5">
          <span class="w-8 h-8 rounded-2xl grid place-items-center bg-button"><Icon name="plus.square.on.square" :size="14" /></span>
          <span class="w-8 h-8 rounded-2xl grid place-items-center" :class="search ? 'bg-orange/15 text-orange' : 'bg-button'"><Icon name="magnifyingglass" :size="14" /></span>
          <span class="inline-flex items-center gap-1.5 h-8 px-3 rounded-2xl bg-red font-mono text-[10px] font-medium"><Icon name="plus" :size="12" />CREATE SESSION</span>
        </div>
      </div>
      <div v-if="search" class="mx-4 mb-2.5 flex items-center gap-2 px-3 py-[9px] rounded-lg bg-button border border-border font-mono text-[11px] text-light/55"><Icon name="magnifyingglass" :size="12" /><span class="flex-1">Search sessions</span><Icon name="xmark" :size="12" /></div>
      <div v-if="banner" class="relative mx-4 mb-3.5 p-[18px] rounded-xl bg-surface border border-border grid justify-items-center gap-2 text-center">
        <span class="font-mono text-[9px] px-[7px] py-[3px] border border-light/70 rounded-[3px]">NEW</span>
        <b class="font-mono text-sm font-bold">4TRACK V2 IS HERE</b>
        <small class="text-xs text-light/70 leading-[1.4]">A whole lot of new features,<br />all of them free.</small>
        <span class="mt-0.5 px-5 py-[9px] rounded-full bg-light text-bg font-mono text-[10px] font-medium">DISCOVER</span>
        <span class="flex gap-[5px] mt-1"><i class="w-[5px] h-[5px] rounded-full bg-light/90" /><i v-for="k in 4" :key="k" class="w-[5px] h-[5px] rounded-full bg-light/30" /></span>
      </div>
      <div class="grid grid-cols-2 gap-x-4 gap-y-3.5 px-4">
        <div v-for="it in ITEMS" :key="it.name" class="grid justify-items-center gap-1">
          <div v-if="it.kind === 'folder'" class="w-full aspect-square p-2.5 grid grid-cols-2 gap-1.5 rounded-[14px] border border-border bg-surface">
            <MockCover v-for="k in 4" :key="k" :seed="it.name + k" :radius="6" />
          </div>
          <MockCover v-else :seed="it.name" :radius="14" class="w-full border border-border">
            <span class="absolute top-2 right-2 w-[26px] h-[26px] rounded-[13px] grid place-items-center bg-surface/70"><Icon name="ellipsis" :size="12" /></span>
          </MockCover>
          <span class="mt-1.5 font-mono text-[11px] font-medium">{{ it.name }}</span>
          <span class="font-mono text-[9px] text-ink-3">{{ it.kind === 'folder' ? it.count + ' SESSIONS' : it.meta }}</span>
        </div>
      </div>
      <div v-if="menu" :class="MENU" class="left-[76px] top-[420px]">
        <div>Open Session<Icon name="play.circle.fill" :size="14" /></div>
        <div>Edit Session<Icon name="pencil" :size="14" /></div>
        <div>Duplicate Session<Icon name="plus.square.on.square" :size="14" /></div>
        <div class="text-ios-red">Delete Session<Icon name="trash" :size="14" /></div>
      </div>
    </template>

    <!-- Mixes -->
    <template v-else-if="tab === 'mixes'">
      <div class="flex items-center justify-between pt-[22px] px-4 pb-3.5"><span :class="TITLE"><i class="w-[3px] h-[3px] rounded-full bg-light" />MIXES</span><span class="w-8 h-8 rounded-2xl grid place-items-center bg-button"><Icon name="magnifyingglass" :size="14" /></span></div>
      <div class="grid gap-2 px-4">
        <div v-for="([n, dur], i) in MIXES" :key="n" class="flex items-center gap-3 p-2.5 rounded-xl bg-button" :class="{ 'outline outline-1 outline-orange': mixMenu && i === 0 }">
          <MockCover :seed="n" :radius="8" class="w-[54px] shrink-0" />
          <div class="flex-1 grid gap-[3px] font-mono text-[11px]"><span>{{ n }}</span><small class="text-[9px] text-ink-3">{{ dur }}</small></div>
          <span class="w-[30px] h-[30px] rounded-[15px] grid place-items-center bg-surface/70"><Icon name="ellipsis" :size="12" /></span>
        </div>
      </div>
      <div v-if="mixMenu" :class="MENU" class="left-[76px] top-[300px]">
        <div>Share Mix<Icon name="square.and.arrow.up" :size="14" /></div>
        <div>Edit Mix<Icon name="pencil" :size="14" /></div>
        <div class="text-ios-red">Delete Mix<Icon name="trash" :size="14" /></div>
      </div>
    </template>

    <!-- Info -->
    <template v-else>
      <div class="grid gap-3.5 px-4 py-5">
        <div :class="CARD" class="transition-colors" :style="tipJar ? 'border-color: #d08024' : ''">
          <span :class="TITLE"><i class="w-[3px] h-[3px] rounded-full bg-light" />TIP JAR</span>
          <b><Icon name="heart" :size="12" /> Enjoying 4TRACK?</b>
          <small>4TRACK is made by one person, and every feature is free and always will be. If the app earns a place in your pocket, a tip helps a lot.</small>
          <span class="grid grid-cols-2 p-0.5 rounded-full bg-button border border-border"><b class="justify-center p-[7px] rounded-full font-mono text-[9px] font-medium bg-light text-bg">ONE TIME</b><b class="justify-center p-[7px] rounded-full font-mono text-[9px] font-medium text-light/70">MONTHLY</b></span>
          <div class="grid grid-cols-3 gap-2 [&>span]:grid [&>span]:justify-items-center [&>span]:gap-1.5 [&>span]:px-1.5 [&>span]:py-3 [&>span]:rounded-lg [&>span]:bg-button [&>span]:border [&>span]:border-border [&>span]:font-mono [&>span]:text-[9px] [&>span]:text-light/70 [&_b]:text-[11px] [&_b]:text-light"><span>SMALL<b>$2.99</b></span><span>NICE<b>$6.99</b></span><span>BIG<b>$12.99</b></span></div>
        </div>
        <div :class="CARD">
          <span :class="TITLE"><i class="w-[3px] h-[3px] rounded-full bg-light" />NEW FEATURES</span>
          <b>FULL EFFECTS ENGINE</b>
          <small>Six inserts per track, automatable, rendered identically live and in the bounce.</small>
        </div>
        <div :class="CARD"><span :class="TITLE"><i class="w-[3px] h-[3px] rounded-full bg-light" />HELP</span><small>Help Center · Support</small></div>
      </div>
    </template>

    <div class="absolute inset-x-0 bottom-3 grid justify-items-center [&_.tabs]:p-0"><MockTabBar :selected="tab" /></div>
  </div>
</template>

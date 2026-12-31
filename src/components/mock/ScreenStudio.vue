<script setup lang="ts">
import { computed } from 'vue'
import Icon from './Icon.vue'
import MockTopBar from './MockTopBar.vue'
import MockRuler from './MockRuler.vue'
import MockTrackHeader from './MockTrackHeader.vue'
import MockLaneBase from './MockLaneBase.vue'
import MockRegion from './MockRegion.vue'
import MockTransport from './MockTransport.vue'
import MockSliderCard from './MockSliderCard.vue'
import MockSlider from './MockSlider.vue'
import MockBpmSheet from './MockBpmSheet.vue'
import MockImportSheet from './MockImportSheet.vue'
import MockMenu from './MockMenu.vue'
import MockAlert from './MockAlert.vue'
import MockChip from './MockChip.vue'
import TapeMachine from '@/assets/TapeMachine.vue'
import type { Shot } from '@/scenes'
import { PPS } from './wave'

const props = defineProps<{ shot: Shot }>()

/* Two sessions. The default one is what the guide shows. The demo one starts with track 1
   empty, so the take recorded in the home hero lands in clear tape and is then edited. */
type Clip = readonly [start: number, duration: number, name: string, seed: number]
interface Track { n: number; fx: boolean; vol: boolean; clips: readonly Clip[] }
const DEFAULT_TRACKS: readonly Track[] = [
  { n: 1, fx: true, vol: false, clips: [[0.3, 2.4, 'Region 1', 3], [3.2, 1.6, 'Region 2', 4]] },
  { n: 2, fx: false, vol: true, clips: [[0.6, 4.6, 'Region 1', 1]] },
  { n: 3, fx: true, vol: false, clips: [[1.0, 4.2, 'Region 1', 2]] },
  { n: 4, fx: false, vol: false, clips: [[1.6, 2.1, 'Region 1', 5]] },
]
const DEMO_TRACKS: readonly Track[] = [
  { n: 1, fx: false, vol: false, clips: [] },
  { n: 2, fx: true, vol: false, clips: [[0.4, 4.2, 'Region 1', 1]] },
  { n: 3, fx: false, vol: true, clips: [[0.9, 3.1, 'Region 1', 2]] },
  { n: 4, fx: false, vol: false, clips: [[1.2, 2.2, 'Region 1', 5]] },
]
/** The demo take: recorded from REC_START for REC_LEN seconds, then committed as a region. */
const REC_START = 1.5, REC_LEN = 3.2
const PLAYHEAD = 1.5
const demo = () => props.shot.scene === 'demo'
const tracks = computed<readonly Track[]>(() => {
  if (!demo()) return DEFAULT_TRACKS
  const t1: Track = { ...DEMO_TRACKS[0]!, fx: !!props.shot.recorded && (props.shot.overlay === 'fx' || !!props.shot.automation), clips: props.shot.recorded ? [[REC_START, REC_LEN, 'Region 1', 3]] : [] }
  return [t1, ...DEMO_TRACKS.slice(1)]
})
const recordingStart = () => (demo() ? REC_START : PLAYHEAD)
const recording = () => props.shot.transport === 'recording'
/** The playhead runs while playing or recording, as far as the phase has gone. */
const ph = () => {
  if (recording()) return recordingStart() + (props.shot.t ?? 0) * REC_LEN
  if (props.shot.transport === 'playing') return PLAYHEAD + (props.shot.t ?? 0) * 3.2
  if (demo() && props.shot.recorded) return REC_START + REC_LEN
  return PLAYHEAD
}
const timeText = () => `${ph().toFixed(2)} s`

/** The region the edit overlays act on: the demo take, or the selected track's first clip. */
const EDIT: ReadonlySet<string> = new Set(['regionMenu', 'crop', 'fade'])
const editing = () => EDIT.has(props.shot.overlay ?? '')
const target = computed(() => {
  const n = demo() ? 1 : props.shot.selected ?? 1
  const c = tracks.value[n - 1]?.clips[0]
  if (!c) return null
  return { n, left: c[0] * PPS, width: Math.max(40, c[1] * PPS), name: c[2], dur: c[1], seed: c[3] }
})
const isTarget = (n: number, i: number) => i === 0 && target.value?.n === n && (props.shot.selected === n || editing())
/** Lane geometry: 38pt header, 112pt lane, region 60pt tall starting 26pt into the lane. */
const LANE_H = 112, REGION_TOP = 26, TRACK_PITCH = 38 + LANE_H
const laneTop = (n: number) => 142 + (props.shot.click ? 58 : 0) + (n - 1) * TRACK_PITCH + 38

const hint = () => {
  switch (props.shot.overlay) {
    case 'crop': return 'Drag the handles to crop · tap away to finish'
    case 'fade': return 'Drag the handles to fade · tap away to finish'
    default: return 'Hold for options · drag to move'
  }
}

const REGION_MENU = [
  { icon: 'doc.on.doc', title: 'Copy', destructive: false, submenu: false },
  { icon: 'plus.square.on.square', title: 'Duplicate', destructive: false, submenu: false },
  { icon: 'arrow.uturn.backward', title: 'Reverse', destructive: false, submenu: false },
  { icon: 'scissors', title: 'Cut at Playhead', destructive: false, submenu: false },
  { icon: 'crop', title: 'Crop', destructive: false, submenu: false },
  { icon: 'line.diagonal', title: 'Fade', destructive: false, submenu: false },
  { icon: 'trash', title: 'Delete', destructive: true, submenu: false, divider: true },
]
const STUDIO_MENU = [
  { icon: 'arrow.backward.square', title: 'Quit Session', destructive: false, submenu: false },
  { icon: 'pencil', title: 'Edit Session', destructive: false, submenu: false },
  { icon: 'info.circle', title: 'Session Info', destructive: false, submenu: false },
  { icon: 'mic', title: 'Input', destructive: false, submenu: true, divider: true },
  { icon: 'headphones', title: 'Output', destructive: false, submenu: true },
  { icon: 'square.and.arrow.down', title: 'Import Audio', destructive: false, submenu: false, divider: true },
  { icon: 'square.and.arrow.up.on.square', title: 'Bounce Session', destructive: false, submenu: false },
  { icon: 'square.and.arrow.up', title: 'Share Session', destructive: false, submenu: false },
  { icon: 'questionmark.circle', title: 'Help Center', destructive: false, submenu: false, divider: true },
  { icon: 'heart', title: 'Tip Jar', destructive: false, submenu: false },
  { icon: 'trash', title: 'Delete Session', destructive: true, submenu: false, divider: true },
]

/* The FX sheet: thirteen accordion cards in the app's order; one is open. */
const FX_LIST = ['Basic Reverb', 'Basic Delay', 'Basic Tape', 'Compressor', 'Chorus', 'Flanger', 'Phaser', 'Tape Delay', 'Room Reverb', 'Hall Reverb', 'Spring Reverb', 'Shimmer', 'Pitch']
const FX_OPEN = 'Basic Delay'
const FX_ACTIVE = new Set(['Basic Reverb', 'Basic Delay'])
const FX_PARAMS = [{ label: 'MIX', value: '25%', position: 0.25 }, { label: 'TIME', value: '0.38 s', position: 0.19 }, { label: 'FEEDBACK', value: '40%', position: 0.4 }]
/* The EQ, as in the Vol & EQ sheet: six bands over a 20 Hz – 20 kHz log axis, ±12 dB. */
const EQ_BANDS = [
  { label: 'CUT', freq: '20 Hz', gain: 'OFF', x: 14, y: 85, off: true },
  { label: 'L-SHELF', freq: '100 Hz', gain: '+0.0 dB', x: 96, y: 85 },
  { label: 'LOW', freq: '200 Hz', gain: '+2.0 dB', x: 132, y: 62 },
  { label: 'MID', freq: '1.0 kHz', gain: '+0.0 dB', x: 215, y: 85, q: 'Q 1.0' },
  { label: 'HIGH', freq: '4.0 kHz', gain: '-1.5 dB', x: 286, y: 102 },
  { label: 'H-SHELF', freq: '8.0 kHz', gain: '+0.0 dB', x: 322, y: 85 },
]

const sheetOpen = () => ['fx', 'vol', 'eq', 'bpm', 'import'].includes(props.shot.overlay ?? '')
const blurred = () => ['bouncing', 'packing', 'processing'].includes(props.shot.overlay ?? '')
const blurText = () => ({ bouncing: 'Bouncing session', packing: 'Packing Session', processing: 'Processing Recording' } as Record<string, string>)[props.shot.overlay ?? ''] ?? ''
const alert = () => {
  switch (props.shot.overlay) {
    case 'exportDone': return { title: 'Export Complete', message: 'Mix saved to Mixes folder', buttons: ['Go to Mix', 'OK'] }
    case 'takeReceived': return { title: 'Take Received', message: '"Take 2 (received)" was added to this session. Pick it from the takes menu.', buttons: ['OK'] }
    case 'diskFull': return { title: 'Disk Full', message: 'Not enough storage space. Recording has been stopped and saved.', buttons: ['OK'] }
    default: return null
  }
}

const LANEHEAD = 'flex items-center justify-between h-[38px] px-2 font-mono text-[10px] font-medium border-y border-light/10'
const DOT = 'shrink-0 w-[3px] h-[3px] rounded-full bg-light'
const HANDLE = 'absolute top-0 w-[14px] h-[60px] grid place-items-center text-surface z-[3]'
const CARD = 'grid gap-3 p-4 bg-surface rounded-lg'
</script>

<template>
  <div class="relative w-[402px] h-[874px] flex flex-col bg-bg overflow-hidden text-light">
    <div class="flex justify-between pt-[18px] px-7 pb-1.5 bg-surface font-[-apple-system,system-ui,sans-serif] text-[15px] font-semibold"><span>9:41</span><span class="text-[11px] tracking-[1px]">●●● ᯤ ▮</span></div>
    <MockTopBar title="Sunday Loop" :snap="shot.snap ?? true" :click="!!shot.click" :loop="!!shot.loop" class="rounded-none" />
    <MockRuler :playhead="ph()" :loop="!!shot.loop" :seconds="7" class="rounded-none shrink-0" />

    <div v-if="shot.click" class="shrink-0">
      <div :class="LANEHEAD" class="h-9 border-t-0"><span class="flex items-center gap-2"><i class="shrink-0 w-1.5 h-1.5 rounded-full bg-accent" />Metronome</span><span class="flex gap-2"><MockChip text="4/4" :width="40" /><MockChip text="120 BPM" :width="64" /></span></div>
      <div class="relative h-[22px] bg-button/50"><span v-for="k in 15" :key="k" class="absolute rounded-full" :class="(k - 1) % 4 === 0 ? 'top-2 w-1.5 h-1.5 bg-light' : 'top-[9px] w-1 h-1 bg-accent/70'" :style="{ left: (k - 1) * 0.5 * PPS + 'px' }" /></div>
    </div>

    <div v-for="t in tracks" :key="t.n" class="relative shrink-0">
      <div v-if="shot.automation && t.n === 1" :class="LANEHEAD"><span class="flex items-center gap-2"><i class="shrink-0 w-1 h-1 rounded-full bg-orange" />Track 1 <span class="text-orange">Basic Delay mix</span></span><span class="flex gap-2"><MockChip text="REMOVE" :width="56" /><MockChip text="SAVE" :width="44" active /></span></div>
      <MockTrackHeader v-else :track="t.n" :armed="shot.armed === t.n" :fx="t.fx" :vol="t.vol" :mode="(shot.selected === t.n || (editing() && target?.n === t.n)) ? 'edit' : 'normal'" :hint="hint()" />
      <MockLaneBase :height="LANE_H" :seconds="8" :dim="shot.automation && t.n === 1">
        <template v-for="(c, i) in t.clips" :key="i">
          <div class="absolute" :style="{ left: c[0] * PPS + 'px', top: REGION_TOP + 'px' }">
            <MockRegion
              :width="Math.max(40, c[1] * PPS)" :name="c[2]" :duration="c[1]" :seed="c[3]"
              :selected="isTarget(t.n, i)" :reversed="isTarget(t.n, i) && !!shot.reversed"
              :fade="shot.overlay === 'fade' && isTarget(t.n, i)"
            />
            <!-- Crop handles: 14 × 60 orange bars flush to each edge, chevrons pointing out. -->
            <template v-if="shot.overlay === 'crop' && isTarget(t.n, i)">
              <span :class="HANDLE" class="left-0 rounded-l bg-orange"><Icon name="chevron.left" :size="10" /></span>
              <span :class="HANDLE" class="right-0 rounded-r bg-orange"><Icon name="chevron.right" :size="10" /></span>
            </template>
            <!-- Fade handles: cream bars at the end of each fade. -->
            <template v-if="shot.overlay === 'fade' && isTarget(t.n, i)">
              <span :class="HANDLE" class="rounded bg-light" :style="{ left: 0.5 * PPS - 7 + 'px' }"><Icon name="line.diagonal" :size="10" /></span>
              <span :class="HANDLE" class="rounded bg-light" :style="{ left: Math.max(40, c[1] * PPS) - 0.6 * PPS - 7 + 'px' }"><Icon name="line.diagonal" :size="10" class="rotate-90" /></span>
            </template>
          </div>
        </template>
        <svg v-if="shot.automation && t.n === 1" class="absolute inset-0 z-[2]" viewBox="0 0 402 112" width="402" height="112" preserveAspectRatio="none">
          <path d="M0 86 L20 86 L100 24 L180 60 L270 48 L402 48 L402 112 L0 112 Z" fill="rgba(208,128,36,0.12)" />
          <path d="M0 86 L20 86 L100 24 L180 60 L270 48 L402 48" fill="none" stroke="#d08024" stroke-width="2" />
          <circle v-for="p in [[20, 86], [100, 24], [180, 60], [270, 48]]" :key="p[0]" :cx="p[0]" :cy="p[1]" r="6" fill="#d08024" stroke="#17120f" stroke-width="1.5" />
        </svg>
        <div v-if="shot.overlay === 'moveTrack' && t.n === 1" class="absolute top-[26px] h-[60px] grid place-content-center justify-items-center gap-[3px] rounded bg-black/70 text-orange font-mono text-[9px] z-[3]" :style="{ left: 0.3 * PPS + 'px', width: 2.4 * PPS + 'px' }"><Icon name="arrow.up.arrow.down" :size="22" /><span>Move to Track 3</span></div>
        <div v-if="shot.overlay === 'deleteRegion' && t.n === 4" class="absolute top-[26px] h-[60px] grid place-content-center justify-items-center gap-[3px] rounded bg-black/80 text-red font-mono text-[9px] z-[3]" :style="{ left: 1.6 * PPS + 'px', width: 2.1 * PPS + 'px' }"><Icon name="trash.fill" :size="26" /><span>Release to Delete</span></div>
        <span v-if="shot.overlay === 'paste' && t.n === 2" class="absolute top-11 px-3 py-1.5 rounded-full bg-orange text-surface font-mono text-[9px] font-medium z-[3]" :style="{ left: 5.4 * PPS + 'px' }">PASTE</span>
        <!-- While recording the app draws a plain red block from the record start to the playhead; the region arrives on stop. -->
        <span v-if="recording() && shot.armed === t.n" class="absolute top-[26px] h-[60px] bg-[rgba(255,69,58,0.3)] border-2 border-[#ff453a] rounded" :style="{ left: recordingStart() * PPS + 'px', width: Math.max(40, (ph() - recordingStart()) * PPS) + 'px' }" />
        <span class="absolute inset-y-0 w-0.5 bg-[#ff453a] z-[2]" :style="{ left: ph() * PPS - 1 + 'px' }" />
      </MockLaneBase>
    </div>

    <div class="mt-auto bg-surface pb-[18px] border-t border-light/10"><MockTransport :state="shot.transport ?? 'idle'" :time="timeText()" /></div>

    <!-- Toast and the first-run tip, 100pt above the bottom. -->
    <Transition name="fade">
      <div v-if="shot.toast" class="absolute inset-x-0 bottom-[100px] z-[5] grid justify-items-center"><span class="px-3.5 py-[9px] rounded-full bg-white/10 backdrop-blur-md border border-light/15 font-mono text-[9px] font-medium text-light">{{ shot.toast }}</span></div>
    </Transition>
    <Transition name="fade">
      <div v-if="shot.tip" class="absolute inset-x-0 bottom-[100px] z-[5] grid justify-items-center"><span class="inline-flex items-center gap-2.5 px-3 py-2 rounded-lg bg-button font-mono text-[9px] font-medium text-light/80">Tap a region for editing options<Icon name="xmark" :size="10" /></span></div>
    </Transition>

    <!-- Hold on a region: the system context menu, with the region as its preview. -->
    <Transition name="fade">
      <div v-if="shot.overlay === 'regionMenu' && target" class="absolute inset-0 z-[6] bg-black/40 backdrop-blur-[6px]">
        <div class="absolute" :style="{ left: Math.min(target.left, 402 - 200 - 12) + 'px', top: laneTop(target.n) + REGION_TOP - 8 + 'px' }">
          <div class="rounded-[16px] overflow-hidden" :style="{ width: Math.min(280, Math.max(160, target.width)) + 'px' }"><MockRegion :width="Math.min(280, Math.max(160, target.width))" :name="target.name" :duration="target.dur" :seed="target.seed" selected :reversed="!!shot.reversed" /></div>
          <div class="mt-3 w-[200px]"><MockMenu :items="REGION_MENU" :width="200" /></div>
        </div>
      </div>
    </Transition>

    <!-- Takes menu -->
    <div v-if="shot.overlay === 'takes'" class="absolute left-3 bottom-[150px] w-[230px] bg-ios rounded-xl overflow-hidden shadow-[0_8px_24px_rgba(0,0,0,0.5)] font-[-apple-system,system-ui,sans-serif] text-[15px] text-white z-[5] [&>div]:flex [&>div]:justify-between [&>div]:items-center [&>div]:px-4 [&>div]:py-2.5">
      <div>Take 1<span>✓</span></div>
      <div>Take 2</div>
      <div class="!p-0 h-1.5 bg-black/25" />
      <div>New Take<Icon name="plus.square.on.square" :size="14" /></div>
      <div>Rename Take<Icon name="pencil" :size="14" /></div>
      <div class="!p-0 h-1.5 bg-black/25" />
      <div class="text-ios-red">Delete Take<Icon name="trash" :size="14" /></div>
    </div>

    <!-- Session menu -->
    <Transition name="fade">
      <div v-if="shot.overlay === 'studioMenu'" class="absolute top-24 right-3 z-[5]"><MockMenu :items="STUDIO_MENU" /></div>
    </Transition>

    <!-- Notes: blurred over the timeline, the note top left, dictation top right. -->
    <Transition name="fade">
      <div v-if="shot.overlay === 'notes'" class="absolute inset-x-0 top-[142px] bottom-[133px] z-[6] bg-black/30 backdrop-blur-xl p-5">
        <span class="absolute right-4 top-4 inline-flex items-center gap-1.5 px-3 h-7 rounded-full bg-red font-mono text-[9px] font-medium text-light"><Icon name="mic.fill" :size="10" />DICTATE</span>
        <p class="pt-12 font-mono text-[10px] leading-[1.5] text-light">Verse: the light under the door<br />Chorus: stay, stay, stay<br /><br />Bridge in Am?</p>
      </div>
    </Transition>

    <!-- Sheets: 520pt detent, drag indicator, centred 48pt title, divider, scrolling body. -->
    <Transition name="sheet">
      <div v-if="sheetOpen()" :key="shot.overlay" class="absolute inset-x-0 bottom-0 z-[6] h-[540px] bg-bg rounded-t-[22px] shadow-[0_-10px_40px_rgba(0,0,0,0.5)] overflow-hidden">
        <div class="h-5 grid place-items-center"><span class="w-9 h-[5px] rounded-[3px] bg-white/30" /></div>
        <template v-if="shot.overlay === 'fx'">
          <div class="h-12 grid place-items-center font-mono text-[10px] font-medium text-light border-b border-light/10">Track 1 FX</div>
          <div class="grid gap-3 p-4 content-start">
            <div v-for="fx in FX_LIST" :key="fx" class="bg-surface rounded-lg overflow-hidden">
              <div class="flex items-center justify-between h-11 px-3 font-mono text-[10px] font-medium uppercase"><span class="flex items-center gap-2"><i class="shrink-0 w-1 h-1 rounded-full" :class="FX_ACTIVE.has(fx) ? 'bg-orange' : 'bg-light/35'" />{{ fx }}</span><Icon name="chevron.down" :size="11" :class="{ 'rotate-180': fx === FX_OPEN }" /></div>
              <div v-if="fx === FX_OPEN" class="grid gap-4 px-3 pb-4">
                <div v-for="r in FX_PARAMS" :key="r.label" class="grid gap-2">
                  <div class="flex items-center font-mono text-[10px] font-medium text-light"><span>{{ r.label }}</span><span class="ml-auto text-accent tabular-nums">{{ r.value }}</span><Icon name="waveform.path" :size="13" class="ml-2 text-light/70" /></div>
                  <MockSlider :position="r.position" />
                </div>
              </div>
            </div>
          </div>
        </template>
        <template v-else-if="shot.overlay === 'vol' || shot.overlay === 'eq'">
          <div class="h-12 grid place-items-center font-mono text-[10px] font-medium text-light border-b border-light/10">Track 1 Vol &amp; EQ</div>
          <div class="grid gap-5 p-4 content-start transition-transform duration-700 ease-out-soft" :class="shot.overlay === 'eq' && '-translate-y-[150px]'">
            <MockSliderCard title="MIX" :rows="[{ label: 'VOLUME', value: '-3.0 dB', position: 0.71 }, { label: 'PAN', value: 'L20', position: 0.4 }]" />
            <div class="grid gap-3">
              <span class="flex items-center gap-2 font-mono text-[10px] font-medium text-light"><i :class="DOT" />EQUALIZER</span>
              <div :class="CARD">
                <svg viewBox="0 0 338 170" width="338" height="170" class="rounded-lg bg-bg">
                  <g stroke="rgba(240,219,164,0.08)"><path d="M48 0v170M80 0v170M112 0v170M155 0v170M187 0v170M219 0v170M262 0v170M294 0v170M0 42h338M0 128h338" /></g>
                  <path d="M0 85h338" stroke="rgba(240,219,164,0.22)" />
                  <text v-for="l in [['100', 80], ['1k', 187], ['10k', 294]]" :key="l[0]" :x="l[1]" y="160" text-anchor="middle" font-family="ui-monospace, Menlo, monospace" font-size="9" fill="rgba(240,219,164,0.4)">{{ l[0] }}</text>
                  <path d="M14 85 C 60 85, 80 85, 96 85 S 120 62, 132 62 S 170 85, 215 85 S 270 102, 286 102 S 310 85, 322 85 L338 85 L338 170 L14 170 Z" fill="rgba(208,128,36,0.12)" />
                  <path d="M14 85 C 60 85, 80 85, 96 85 S 120 62, 132 62 S 170 85, 215 85 S 270 102, 286 102 S 310 85, 322 85 L338 85" fill="none" stroke="#d08024" stroke-width="2" />
                  <g v-for="b in EQ_BANDS" :key="b.label" :opacity="b.off ? 0.35 : 1"><circle :cx="b.x" :cy="b.y" r="7" fill="#d08024" stroke="#17120f" stroke-width="1.5" /><text :x="b.x" :y="b.y - 12" text-anchor="middle" font-family="ui-monospace, Menlo, monospace" font-size="9" fill="#f0dba4">{{ b.label }}</text></g>
                </svg>
                <div v-for="b in EQ_BANDS" :key="b.label" class="flex items-center font-mono text-[10px] font-medium text-light"><span class="w-[92px]">{{ b.label }}</span><span class="text-accent">{{ b.freq }}</span><span v-if="b.q" class="ml-3 inline-flex items-center gap-1.5 text-[9px]"><i class="w-[18px] h-[18px] grid place-items-center rounded-[3px] bg-button border border-border"><Icon name="minus" :size="8" /></i>{{ b.q }}<i class="w-[18px] h-[18px] grid place-items-center rounded-[3px] bg-button border border-border"><Icon name="plus" :size="8" /></i></span><span class="ml-auto text-accent tabular-nums">{{ b.gain }}</span><Icon name="waveform.path" :size="13" class="ml-2 text-light/70" /></div>
              </div>
            </div>
          </div>
        </template>
        <div v-else class="px-4 pb-6 grid gap-3.5 content-start">
          <MockBpmSheet v-if="shot.overlay === 'bpm'" />
          <MockImportSheet v-else-if="shot.overlay === 'import'" />
        </div>
      </div>
    </Transition>

    <!-- Bounce / pack: a blurred full-screen overlay with the reels and a line of text. -->
    <Transition name="fade">
      <div v-if="blurred()" class="absolute inset-0 z-[7] bg-black/30 backdrop-blur-xl grid place-items-center">
        <div class="grid justify-items-center gap-5 text-light">
          <div class="w-[150px] text-light/80 [&_svg]:w-full [&_svg]:h-auto"><TapeMachine /></div>
          <span class="font-mono text-[10px] font-medium">{{ blurText() }}</span>
        </div>
        <div v-if="shot.overlay === 'bouncing'" class="absolute bottom-10 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/10 border border-light/15 text-[12px] text-light/80 font-[-apple-system,system-ui,sans-serif]"><Icon name="heart" :size="11" class="text-orange" />Enjoy 4TRACK? It's made by one person.<span class="font-mono text-[9px] font-medium text-orange">TIP JAR</span></div>
      </div>
    </Transition>

    <!-- The system share card with the packed session. -->
    <Transition name="fade">
      <div v-if="shot.overlay === 'share'" class="absolute inset-0 z-[7] bg-black/25">
        <div class="absolute inset-x-5 top-[256px] grid gap-3 p-3 bg-[#2b2724]/95 backdrop-blur-2xl rounded-[28px] shadow-[0_20px_60px_rgba(0,0,0,0.5)] font-[-apple-system,system-ui,sans-serif] text-white">
          <div class="flex items-center gap-3 px-2 pt-2 pb-3 border-b-[0.5px] border-white/15">
            <span class="w-11 h-12 grid place-items-center rounded-md bg-white/90 text-black/60"><Icon name="waveform.path" :size="18" /></span>
            <span class="grid"><b class="text-[16px] font-semibold">Sunday Loop</b><small class="text-[14px] text-white/55">Archive · 2.4 MB</small></span>
          </div>
          <div class="flex gap-5 px-2 py-2 border-b-[0.5px] border-white/15">
            <span class="grid justify-items-center gap-1.5 text-[11px]"><i class="w-[60px] h-[60px] grid place-items-center rounded-[14px] bg-red text-light"><Icon name="opticaldisc" :size="28" /></i>4track</span>
            <span class="grid justify-items-center gap-1.5 text-[11px]"><i class="w-[60px] h-[60px] grid place-items-center rounded-[14px] bg-white text-black"><Icon name="ellipsis" :size="26" /></i>More</span>
          </div>
          <div class="flex gap-5 px-2 pt-2 pb-3">
            <span v-for="a in [['Copy', 'doc.on.doc'], ['Save to Files', 'folder'], ['Use as Ringtone', 'metronome']]" :key="a[0]" class="grid justify-items-center gap-2 w-[76px] text-center text-[11px] leading-[1.25]"><i class="w-[60px] h-[60px] grid place-items-center rounded-full bg-white/10"><Icon :name="a[1]!" :size="24" /></i>{{ a[0] }}</span>
          </div>
        </div>
      </div>
    </Transition>

    <!-- Alerts -->
    <Transition name="fade">
      <div v-if="alert()" :key="shot.overlay" class="absolute inset-0 z-[8] grid place-items-center bg-black/35"><MockAlert v-bind="alert()!" /></div>
    </Transition>
  </div>
</template>

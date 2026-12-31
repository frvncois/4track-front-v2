<script setup lang="ts">
/**
 * An iPhone body around a 402 × 874 screen, scaled by `scale`.
 *
 * Built with real thickness: a stack of thin layers along z makes the side wall
 * (visible when the camera tilts), a brighter rim on the front edge, and the
 * screen sits in a recess with glass over it. The parent's perspective and
 * rotations do the rest; nothing here is a painted shadow.
 */
withDefaults(defineProps<{ scale?: number }>(), { scale: 0.5 })
/**
 * Thickness of the body. An iPhone is about 8.3 mm thick for 71.6 mm wide; at
 * 426 px wide that is ~48 px. The wall is SLICES layers STEP px apart.
 */
const SLICES = 14
const STEP = 3.4
const DEPTH = SLICES * STEP
/**
 * The stage's perspective. A slice further back projects smaller, which would
 * tuck the wall behind the front plate; scaling each slice up by its distance
 * keeps the wall flush with the face so the thickness actually shows.
 */
const PERSPECTIVE = 1200
const sliceStyle = (i: number) => {
  const d = (SLICES - i) * STEP
  return { transform: `translateZ(${-d}px) scale(${1 + d / PERSPECTIVE})` }
}
</script>

<template>
  <div class="relative shrink-0 [transform-style:preserve-3d]" :style="{ width: 426 * scale + 'px', height: 898 * scale + 'px' }">
    <div class="absolute top-0 left-0 w-[426px] h-[898px] origin-top-left [transform-style:preserve-3d]" :style="{ transform: `scale(${scale})` }">
      <!-- Side wall: slices from the back plane forward, titanium with a faint edge line -->
      <div
        v-for="i in SLICES" :key="i"
        class="absolute inset-0 rounded-[68px]"
        :class="i === 1 ? 'bg-[#0b0908] shadow-[inset_0_0_0_2px_rgba(240,219,164,0.12)]' : 'bg-[linear-gradient(160deg,#4a403a,#2a221d_45%,#1a1512)] shadow-[inset_0_0_0_1.5px_rgba(240,219,164,0.22)]'"
        :style="sliceStyle(i)"
      />

      <!-- Front plate: the frame face, with a bright rim and a soft bevel -->
      <div class="absolute inset-0 rounded-[68px] bg-[linear-gradient(160deg,#4a403a,#1a1512_38%,#0d0a08)] shadow-[inset_0_0_0_1.5px_rgba(240,219,164,0.3),inset_0_0_0_4px_#0a0807,inset_0_1px_0_1px_rgba(255,255,255,0.08)]" style="transform: translateZ(1px)" />

      <!-- Buttons, standing off the side wall -->
      <span class="absolute -left-[3px] top-[150px] w-[3px] h-8 rounded-sm bg-[#2b2420] shadow-[inset_0_0_0_1px_rgba(240,219,164,0.2)]" :style="{ transform: `translateZ(${-DEPTH / 2}px)` }" />
      <span class="absolute -left-[3px] top-[210px] w-[3px] h-[62px] rounded-sm bg-[#2b2420] shadow-[inset_0_0_0_1px_rgba(240,219,164,0.2)]" :style="{ transform: `translateZ(${-DEPTH / 2}px)` }" />
      <span class="absolute -left-[3px] top-[286px] w-[3px] h-[62px] rounded-sm bg-[#2b2420] shadow-[inset_0_0_0_1px_rgba(240,219,164,0.2)]" :style="{ transform: `translateZ(${-DEPTH / 2}px)` }" />
      <span class="absolute -right-[3px] top-[230px] w-[3px] h-24 rounded-sm bg-[#2b2420] shadow-[inset_0_0_0_1px_rgba(240,219,164,0.2)]" :style="{ transform: `translateZ(${-DEPTH / 2}px)` }" />

      <!-- Screen recess and glass -->
      <div class="absolute inset-3 rounded-[58px] overflow-hidden bg-bg shadow-[inset_0_0_0_1px_rgba(0,0,0,0.9),inset_0_0_14px_rgba(0,0,0,0.6)]" style="transform: translateZ(1.5px)">
        <slot />
        <span class="absolute top-3 left-1/2 w-[126px] h-9 -ml-[63px] rounded-[20px] bg-black" />
        <!-- Glass: a diagonal sheen and darker corners -->
        <span class="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,0.07)_0%,rgba(255,255,255,0.02)_28%,transparent_45%,transparent_70%,rgba(255,255,255,0.03)_100%)]" />
        <span class="pointer-events-none absolute inset-0 shadow-[inset_0_0_40px_rgba(0,0,0,0.35)]" />
      </div>

      <!-- Ground shadow, behind everything -->
      <div class="absolute inset-0 rounded-[68px] shadow-[0_60px_120px_rgba(0,0,0,0.55),0_20px_40px_rgba(0,0,0,0.35)]" :style="{ transform: `translateZ(${-DEPTH - 1}px)` }" />
    </div>
  </div>
</template>

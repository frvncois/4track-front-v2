/**
 * Camera and state for the phone. A shot names a screen, an optional overlay,
 * studio state flags, and where the camera looks: the app point (x, y in the
 * 402 × 874 screen) to centre, the zoom, and the phone's tilt.
 */
export type Screen = 'splash' | 'sessions' | 'mixes' | 'info' | 'studio' | 'player'
export type Overlay =
  | 'none' | 'sessionMenu' | 'studioMenu' | 'mixMenu' | 'fx' | 'vol' | 'eq' | 'bpm' | 'import'
  | 'moveTrack' | 'deleteRegion' | 'processing' | 'exportDone' | 'takeReceived' | 'diskFull'
  | 'takes' | 'search' | 'notes' | 'tipJar' | 'helpBanner' | 'paste'
  | 'regionMenu' | 'crop' | 'fade' | 'bouncing' | 'packing' | 'share'

export interface Shot {
  screen: Screen
  overlay?: Overlay
  armed?: number | null
  selected?: number | null
  loop?: boolean
  click?: boolean
  automation?: boolean
  transport?: 'idle' | 'playing' | 'recording'
  snap?: boolean
  /** The demo session: track 1 starts empty and the take recorded in the hero lands there. */
  scene?: 'demo'
  /** Demo: the recorded take is committed as a region on track 1. */
  recorded?: boolean
  /** Demo: that region plays backwards (after Reverse). */
  reversed?: boolean
  /** A capsule toast over the transport, e.g. "Region copied". */
  toast?: string
  /** The first-run tip "Tap a region for editing options". */
  tip?: boolean
  /** 0…1 phase inside the current slide, driven by scroll; the mock animates with it. */
  t?: number
  x: number
  y: number
  z: number
  rx?: number
  ry?: number
  rz?: number
}

export const CX = 201

export const whole = (screen: Screen, o: Partial<Shot> = {}): Shot => ({ screen, x: CX, y: 437, z: 1.0, rx: 8, ry: -22, rz: 3, ...o })
export const splash: Shot = { screen: 'splash', x: CX, y: 437, z: 1.0, rx: 6, ry: -18, rz: 2 }
export const tabBar = (screen: Screen = 'sessions', o: Partial<Shot> = {}): Shot => ({ screen, x: CX, y: 806, z: 2.1, rx: -8, ry: 10, rz: -1, ...o })
export const studio = (o: Partial<Shot> = {}): Shot => ({ screen: 'studio', x: CX, y: 437, z: 1.0, rx: 8, ry: -22, rz: 3, transport: 'idle', armed: null, selected: null, ...o })
export const topBar = (o: Partial<Shot> = {}): Shot => studio({ x: CX, y: 92, z: 2.2, rx: 10, ry: -12, rz: 1, ...o })
export const ruler = (o: Partial<Shot> = {}): Shot => studio({ x: 160, y: 150, z: 2.4, rx: 8, ry: -8, rz: 0.5, ...o })
export const track = (n: number, o: Partial<Shot> = {}): Shot => studio({ x: 170, y: 134 + (n - 1) * 150 + 80, z: 2.1, rx: 6, ry: -10, rz: 1, ...o })
export const header = (n: number, o: Partial<Shot> = {}): Shot => studio({ x: 260, y: 134 + (n - 1) * 150 + 19, z: 2.4, rx: 4, ry: -8, rz: 0.5, ...o })
export const lanes = (o: Partial<Shot> = {}): Shot => studio({ x: CX, y: 420, z: 1.25, rx: 8, ry: -16, rz: 2, ...o })
export const transport = (o: Partial<Shot> = {}): Shot => studio({ x: CX, y: 800, z: 2.0, rx: -10, ry: 12, rz: -1.5, ...o })
export const sheet = (overlay: Overlay, o: Partial<Shot> = {}): Shot => studio({ overlay, x: CX, y: 600, z: 1.35, rx: -6, ry: 10, rz: -1, ...o })
export const menu = (o: Partial<Shot> = {}): Shot => topBar({ overlay: 'studioMenu', x: 300, y: 330, z: 1.45, ...o })

export const HOME_SHOT: Shot = whole('sessions', { rx: 8, ry: -18, rz: 3 })

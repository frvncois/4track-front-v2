<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import * as THREE from 'three'
import { CSS3DObject, CSS3DRenderer } from 'three/examples/jsm/renderers/CSS3DRenderer.js'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import PhoneApp from '@/components/mock/PhoneApp.vue'
import type { Shot } from '@/scenes'

/**
 * The phone, rendered. The body is real geometry under physical lighting in
 * WebGL: a titanium frame with a brushed edge, a glass back, a soft shadow.
 * The screen is the live Vue mock, placed in the same camera through the
 * CSS3D renderer behind a transparent hole in the WebGL layer, so it stays
 * crisp and keeps animating.
 *
 * Units are app points: the screen is 402 × 874, the body 426 × 898 × 46.
 * `shot` picks what the camera looks at (x, y on the screen), how close (z)
 * and how the phone sits (rx, ry, rz). The camera eases toward it every frame.
 */
const props = defineProps<{ shot: Shot; scale?: number }>()

const host = ref<HTMLElement | null>(null)
const screenEl = ref<HTMLElement | null>(null)

const W = 426, H = 898, D = 46, R = 68
const SW = 402, SH = 874, SR = 58
const FOV = 26

let renderer: THREE.WebGLRenderer | null = null
let css: CSS3DRenderer | null = null
let scene: THREE.Scene
let camera: THREE.PerspectiveCamera
let phone: THREE.Group
let raf = 0
let ro: ResizeObserver | null = null

/* Camera state, eased toward the shot. */
const cur = { x: 201, y: 437, z: 1, rx: 0, ry: 0, rz: 0 }
const tgt = { ...cur }

function roundedRect(w: number, h: number, r: number) {
  const s = new THREE.Shape()
  const x = -w / 2, y = -h / 2
  s.moveTo(x + r, y)
  s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0, false)
  s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2, false)
  s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI, false)
  s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5, false)
  return s
}

/** A soft contact shadow as a texture: a blurred rounded rectangle. */
function shadowTexture() {
  const c = document.createElement('canvas'); c.width = 512; c.height = 1024
  const ctx = c.getContext('2d')!
  ctx.clearRect(0, 0, c.width, c.height)
  ctx.shadowColor = 'rgba(0,0,0,1)'; ctx.shadowBlur = 90
  ctx.fillStyle = 'rgba(0,0,0,1)'
  const x = 110, y = 140, w = 292, h = 744, r = 60
  ctx.beginPath()
  ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r)
  ctx.closePath(); ctx.fill(); ctx.fill()
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace
  return t
}

function buildPhone() {
  const g = new THREE.Group()

  // Side wall: titanium. Front and back caps: black glass (the bezel is part of the front glass).
  const titanium = new THREE.MeshPhysicalMaterial({ color: new THREE.Color('#3a322c'), metalness: 1, roughness: 0.42, clearcoat: 0.5, clearcoatRoughness: 0.3, envMapIntensity: 1.2 })
  const blackGlass = new THREE.MeshPhysicalMaterial({ color: new THREE.Color('#0a0807'), metalness: 0, roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.06, envMapIntensity: 0.8 })

  // The body is one solid slab; the screen area is simply not drawn (see the occluder).
  const slab = new THREE.ExtrudeGeometry(roundedRect(W, H, R), { depth: D, bevelEnabled: true, bevelSize: 3, bevelThickness: 3, bevelSegments: 5, curveSegments: 32 })
  slab.translate(0, 0, -D / 2)
  const body = new THREE.Mesh(slab, [blackGlass, titanium])
  g.add(body)

  // Occluder over the screen: depth only, drawn first, so the slab's front face is skipped there
  // and the CSS3D screen behind the canvas shows through. It is a hair smaller than the screen,
  // so the bezel overlaps the screen's edge and no backdrop shows between the two antialiased rims.
  const INSET = 2
  const hole = new THREE.Mesh(new THREE.ShapeGeometry(roundedRect(SW - INSET * 2, SH - INSET * 2, SR - INSET), 32), new THREE.MeshBasicMaterial({ colorWrite: false }))
  hole.position.z = D / 2 + 3.6
  hole.renderOrder = -1
  g.add(hole)

  // Buttons.
  const mkBtn = (x: number, y: number, len: number) => {
    const b = new THREE.Mesh(new THREE.ExtrudeGeometry(roundedRect(4, len, 2), { depth: D * 0.45, bevelEnabled: true, bevelSize: 1, bevelThickness: 1, bevelSegments: 2 }), titanium)
    b.geometry.translate(0, 0, -D * 0.225)
    b.position.set(x, y, 0)
    return b
  }
  g.add(mkBtn(-W / 2 - 1.5, H / 2 - 150 - 16, 32))
  g.add(mkBtn(-W / 2 - 1.5, H / 2 - 210 - 31, 62))
  g.add(mkBtn(-W / 2 - 1.5, H / 2 - 286 - 31, 62))
  g.add(mkBtn(W / 2 + 1.5, H / 2 - 230 - 48, 96))

  // Contact shadow, a little behind and below, as if the phone floats just off the backdrop.
  const sh = new THREE.Mesh(new THREE.PlaneGeometry(W * 1.75, H * 1.37), new THREE.MeshBasicMaterial({ map: shadowTexture(), transparent: true, opacity: 0.5, depthWrite: false }))
  sh.position.set(22, -46, -D / 2 - 18)
  sh.renderOrder = -2
  g.add(sh)

  return g
}

function fit() {
  if (!host.value || !renderer || !css) return
  const w = host.value.clientWidth, h = host.value.clientHeight
  renderer.setSize(w, h, false)
  css.setSize(w, h)
  camera.aspect = w / h
  camera.updateProjectionMatrix()
}

/** Distance at which the phone appears at `scale` × its point size. */
function baseDistance() {
  const h = host.value?.clientHeight ?? 900
  const css = host.value ? parseFloat(getComputedStyle(host.value).getPropertyValue('--k')) : NaN
  const k = props.scale ?? (Number.isFinite(css) ? css : 0.76)
  return h / (2 * k * Math.tan((FOV * Math.PI) / 360))
}

const ease = (a: number, b: number, t: number) => a + (b - a) * t
function frameLoop() {
  if (!renderer || !css) return
  const t = 0.07
  cur.x = ease(cur.x, tgt.x, t); cur.y = ease(cur.y, tgt.y, t); cur.z = ease(cur.z, tgt.z, t)
  cur.rx = ease(cur.rx, tgt.rx, t); cur.ry = ease(cur.ry, tgt.ry, t); cur.rz = ease(cur.rz, tgt.rz, t)

  phone.rotation.set(THREE.MathUtils.degToRad(cur.rx), THREE.MathUtils.degToRad(cur.ry), THREE.MathUtils.degToRad(cur.rz))
  phone.updateMatrixWorld()

  // The point on the screen the shot centres, in world space.
  const local = new THREE.Vector3(cur.x - 201, -(cur.y - 437), D / 2 + 3.2)
  const target = local.applyMatrix4(phone.matrixWorld)
  const dist = baseDistance() / cur.z
  camera.position.set(target.x, target.y, target.z + dist)
  camera.lookAt(target)

  renderer.render(scene, camera)
  css.render(scene, camera)
  raf = requestAnimationFrame(frameLoop)
}

/** The phone always leans away, like one resting on a stand: the top tips back and the right
 *  edge turns away. Shots give the amount of each tilt; the sign is fixed here, so no shot can
 *  bring the top-right corner toward the viewer. */
function applyShot(s: Shot) {
  tgt.x = s.x; tgt.y = s.y; tgt.z = s.z
  tgt.rx = -Math.abs(s.rx ?? 0); tgt.ry = Math.abs(s.ry ?? 0); tgt.rz = s.rz ?? 0
}

onMounted(() => {
  const el = host.value!
  scene = new THREE.Scene()
  camera = new THREE.PerspectiveCamera(FOV, 1, 10, 20000)

  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.setClearColor(0x000000, 0)
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.05
  renderer.domElement.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;z-index:2;pointer-events:none'
  el.appendChild(renderer.domElement)

  css = new CSS3DRenderer()
  css.domElement.style.cssText = 'position:absolute;inset:0;z-index:1;pointer-events:none'
  el.appendChild(css.domElement)

  // Reflections and fill from a studio room; a warm key from the upper left.
  const pmrem = new THREE.PMREMGenerator(renderer)
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
  const key = new THREE.DirectionalLight(0xfff1dc, 1.6)
  key.position.set(-700, 900, 1500)
  scene.add(key)
  const rim = new THREE.DirectionalLight(0xffd9b0, 0.6)
  rim.position.set(900, -300, 600)
  scene.add(rim)
  scene.add(new THREE.AmbientLight(0xffffff, 0.12))

  phone = buildPhone()
  scene.add(phone)

  // The live screen: the Vue-rendered mock, handed to CSS3D. Vue keeps patching the same node.
  const screen = new CSS3DObject(screenEl.value!)
  screen.position.set(0, 0, D / 2 + 3.2)
  phone.add(screen)

  applyShot(props.shot)
  Object.assign(cur, tgt)
  fit()
  ro = new ResizeObserver(fit)
  ro.observe(el)
  raf = requestAnimationFrame(frameLoop)
})

watch(() => props.shot, applyShot, { deep: true })

onBeforeUnmount(() => {
  cancelAnimationFrame(raf)
  ro?.disconnect()
  renderer?.dispose()
  renderer = null
  css = null
})
</script>

<template>
  <div ref="host" class="stage relative w-full h-full overflow-hidden">
    <!-- Rendered by Vue, then adopted by the CSS3D renderer. -->
    <div ref="screenEl" class="w-[402px] h-[874px] rounded-[58px] overflow-hidden bg-bg">
      <PhoneApp :shot="shot" />
    </div>
  </div>
</template>

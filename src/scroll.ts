import type Lenis from 'lenis'

/** The one Lenis instance, so pages can scroll through it instead of around it. */
export const scroller: { lenis: Lenis | null } = { lenis: null }

export function scrollTo(y: number, opts: { immediate?: boolean; duration?: number; onDone?: () => void } = {}) {
  const l = scroller.lenis
  if (l) l.scrollTo(y, { immediate: opts.immediate, duration: opts.duration ?? 1.0, lock: true, force: true, onComplete: opts.onDone })
  else { window.scrollTo({ top: y, behavior: opts.immediate ? 'auto' : 'smooth' }); opts.onDone?.() }
}

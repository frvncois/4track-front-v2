/** The same deterministic fake waveform the app's help uses, so clips match. */
export function samples(seed: number, count = 120): number[] {
  const out: number[] = []
  for (let i = 0; i < count; i++) {
    const t = i / count
    const s = seed
    const a = Math.sin(t * Math.PI * (3 + s)) * 0.35
    const b = Math.sin(t * Math.PI * (11 + s * 2) + s) * 0.2
    const c = Math.sin(t * Math.PI * (29 + s) * 0.5) * 0.12
    const env = 0.55 + 0.45 * Math.sin(t * Math.PI)
    out.push(Math.min(1, Math.max(0.06, Math.abs(a + b + c) * 1.4 * env + 0.08)))
  }
  return out
}

/** Pixels per second in every timeline mock, as in the app's help. */
export const PPS = 50

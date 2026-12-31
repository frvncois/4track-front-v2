import { reactive } from 'vue'
import { TOPICS, isPlain } from '@/guide'

/** Open state of the command palette, shared with the sidebar and the ⌘K shortcut. */
export const palette = reactive({ open: false })

export interface Hit { to: string; topic: string; n: string; title: string; text: string; score: number }

interface Entry { to: string; topic: string; n: string; title: string; text: string; words: string }
const INDEX: Entry[] = TOPICS.flatMap((t) => [
  { to: `/docs/${t.id}`, topic: t.title, n: t.n, title: t.title, text: t.lede, words: `${t.title} ${t.lede}`.toLowerCase() },
  ...t.slides.map((s) => ({
    to: isPlain(t.id) ? `/docs/${t.id}#${s.id}` : `/docs/${t.id}#${s.id}`,
    topic: t.title, n: t.n, title: s.title, text: s.text.join(' '),
    words: `${s.title} ${s.text.join(' ')}`.toLowerCase(),
  })),
])

/** Shown before typing. */
export const SUGGESTIONS = ['Record', 'Headphones', 'Loop', 'Metronome', 'Crop', 'Copy and paste', 'Fade', 'Takes', 'Share', 'Bounce', 'Automation', 'EQ', 'Snap']

export function search(q: string, limit = 8): Hit[] {
  const terms = q.toLowerCase().split(/\s+/).filter(Boolean)
  if (!terms.length) return []
  const hits: Hit[] = []
  for (const e of INDEX) {
    let score = 0
    for (const term of terms) {
      if (!e.words.includes(term)) { score = 0; break }
      score += e.title.toLowerCase().includes(term) ? 10 : 1
      if (e.title.toLowerCase().startsWith(term)) score += 5
    }
    if (score) hits.push({ to: e.to, topic: e.topic, n: e.n, title: e.title, text: snippet(e.text, terms[0]!), score })
  }
  return hits.sort((a, b) => b.score - a.score).slice(0, limit)
}

function snippet(text: string, term: string) {
  const i = text.toLowerCase().indexOf(term)
  if (i < 0) return text.slice(0, 110) + (text.length > 110 ? '…' : '')
  const start = Math.max(0, i - 50)
  return (start ? '…' : '') + text.slice(start, start + 120) + (start + 120 < text.length ? '…' : '')
}

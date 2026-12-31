<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { palette, search, SUGGESTIONS, type Hit } from '@/search'
import { TOPICS } from '@/guide'

/**
 * A command palette over the guide: ⌘K or the search icon opens it, type to
 * filter slides, arrows and Enter to pick, Escape to close.
 */
const router = useRouter()
const q = ref('')
const sel = ref(0)
const input = ref<HTMLInputElement | null>(null)

const hits = computed<Hit[]>(() => search(q.value))
const empty = computed(() => q.value.trim().length > 0 && hits.value.length === 0)

/** Rows shown: results when typing, otherwise suggestions then the topics. */
const rows = computed(() => {
  if (q.value.trim()) return hits.value.map((h) => ({ kind: 'hit' as const, ...h }))
  return [
    ...SUGGESTIONS.map((s) => ({ kind: 'suggest' as const, label: s })),
    ...TOPICS.map((t) => ({ kind: 'topic' as const, to: `/docs/${t.id}`, n: t.n, title: t.title })),
  ]
})

function close() { palette.open = false }
function pick(i = sel.value) {
  const r = rows.value[i]
  if (!r) return
  if (r.kind === 'suggest') { q.value = r.label; sel.value = 0; return }
  close()
  router.push(r.to)
}

function onKey(e: KeyboardEvent) {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); palette.open = !palette.open; return }
  if (!palette.open) return
  if (e.key === 'Escape') { e.preventDefault(); close() }
  if (e.key === 'ArrowDown') { e.preventDefault(); sel.value = Math.min(rows.value.length - 1, sel.value + 1); scrollSel() }
  if (e.key === 'ArrowUp') { e.preventDefault(); sel.value = Math.max(0, sel.value - 1); scrollSel() }
  if (e.key === 'Enter') { e.preventDefault(); pick() }
}
function scrollSel() { nextTick(() => document.querySelector<HTMLElement>('[data-sel="1"]')?.scrollIntoView({ block: 'nearest' })) }

watch(() => palette.open, (o) => { if (o) { q.value = ''; sel.value = 0; nextTick(() => input.value?.focus()) } })
watch(q, () => (sel.value = 0))
onMounted(() => window.addEventListener('keydown', onKey, true))
onBeforeUnmount(() => window.removeEventListener('keydown', onKey, true))
</script>

<template>
  <Teleport to="body">
    <Transition name="fade">
      <div v-if="palette.open" class="fixed inset-0 z-[200] grid items-start justify-items-center pt-[14vh] px-4 bg-black/60 backdrop-blur-sm" @click.self="close">
        <div class="w-full max-w-[640px] bg-surface border border-border rounded-xl shadow-[0_30px_80px_rgba(0,0,0,0.6)] overflow-hidden" role="dialog" aria-label="Search the guide">
          <div class="flex items-center gap-3 px-4 h-14 border-b border-rule">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" class="text-ink-3 shrink-0"><path d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4" /></svg>
            <input ref="input" v-model="q" type="text" @keydown.esc.prevent="close" placeholder="Search the guide…" class="flex-1 bg-transparent outline-none text-light placeholder:text-ink-3 text-base" autocomplete="off" spellcheck="false" />
            <kbd class="mono-tiny text-ink-3 px-1.5 py-1 border border-border rounded">esc</kbd>
          </div>

          <div class="max-h-[60vh] overflow-y-auto py-2">
            <p v-if="empty" class="px-4 py-8 text-center text-ink-3">Nothing in the guide matches &ldquo;{{ q }}&rdquo;.</p>

            <template v-else>
              <p v-if="!q.trim()" class="mono-tiny text-ink-3 px-4 pt-2 pb-1">Suggestions</p>
              <template v-for="(r, i) in rows" :key="i">
                <p v-if="r.kind === 'topic' && (i === 0 || rows[i - 1]!.kind !== 'topic')" class="mono-tiny text-ink-3 px-4 pt-4 pb-1">Topics</p>
                <button
                  class="w-full text-left px-4 py-2.5 flex items-start gap-3 transition-colors"
                  :class="i === sel ? 'bg-button text-light' : 'text-ink-2 hover:bg-button/60'"
                  :data-sel="i === sel ? 1 : 0"
                  @mouseenter="sel = i" @click="pick(i)"
                >
                  <template v-if="r.kind === 'suggest'">
                    <span class="mono-tiny text-ink-3 w-8 pt-1">→</span><span class="text-light">{{ r.label }}</span>
                  </template>
                  <template v-else-if="r.kind === 'topic'">
                    <span class="mono-tiny text-orange w-8 pt-1">{{ r.n }}</span><span class="text-light">{{ r.title }}</span>
                  </template>
                  <template v-else>
                    <span class="mono-tiny text-orange w-8 pt-1 shrink-0">{{ r.n }}</span>
                    <span class="grid gap-0.5 min-w-0">
                      <span class="text-light">{{ r.title }} <span class="text-ink-3 text-sm">· {{ r.topic }}</span></span>
                      <span class="text-sm text-ink-3 truncate">{{ r.text }}</span>
                    </span>
                  </template>
                </button>
              </template>
            </template>
          </div>

          <div class="flex gap-4 px-4 py-2.5 border-t border-rule mono-tiny text-ink-3">
            <span><kbd class="px-1 border border-border rounded">↑</kbd> <kbd class="px-1 border border-border rounded">↓</kbd> navigate</span>
            <span><kbd class="px-1 border border-border rounded">↵</kbd> open</span>
            <span class="ml-auto"><kbd class="px-1 border border-border rounded">⌘K</kbd> search</span>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
/** Stand-ins for the SF Symbols the app uses, drawn on a 24-point grid. */
const PATHS: Record<string, string> = {
  'repeat': 'M17 2l4 4-4 4M3 11V9a4 4 0 0 1 4-4h14M7 22l-4-4 4-4M21 13v2a4 4 0 0 1-4 4H3',
  'arrow.left.and.line.vertical.and.arrow.right': 'M12 4v16M8 8l-4 4 4 4M4 12h5M16 8l4 4-4 4M20 12h-5',
  'metronome': 'M9 3h6l3 17H6L9 3zM12 3v10M15 8l4-3',
  'note.text': 'M5 4h14v16H5zM8 9h8M8 13h8M8 17h5',
  'ellipsis': 'M5 12h.01M12 12h.01M19 12h.01',
  'magnifyingglass': 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4',
  'plus': 'M12 5v14M5 12h14',
  'minus': 'M5 12h14',
  'play.fill': 'M7 4l13 8-13 8z',
  'play.circle.fill': 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM10 8l6 4-6 4z',
  'stop.circle.fill': 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM9 9h6v6H9z',
  'circle.fill': 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z',
  'backward.end.fill': 'M5 5v14M19 5L8 12l11 7z',
  'forward.end.fill': 'M19 5v14M5 5l11 7-11 7z',
  'arrow.up.arrow.down': 'M8 20V4M4 8l4-4 4 4M16 4v16M12 16l4 4 4-4',
  'trash.fill': 'M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14',
  'trash': 'M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14',
  'chevron.left': 'M15 5l-7 7 7 7',
  'chevron.right': 'M9 5l7 7-7 7',
  'chevron.down': 'M5 9l7 7 7-7',
  'xmark': 'M6 6l12 12M18 6L6 18',
  'square.and.arrow.up': 'M12 15V3M8 7l4-4 4 4M5 11v9h14v-9',
  'square.and.arrow.down': 'M12 3v12M8 11l4 4 4-4M5 13v7h14v-7',
  'square.and.arrow.up.on.square': 'M12 13V3M8 7l4-4 4 4M4 10v10h12v-5M9 7H4M20 15V5h-4',
  'arrow.backward.square': 'M4 4h16v16H4zM15 12H8M11 9l-3 3 3 3',
  'plus.square.on.square': 'M8 8h12v12H8zM4 16V4h12M14 11v6M11 14h6',
  'pencil': 'M4 20l4-1L19 8l-3-3L5 16l-1 4zM14 7l3 3',
  'info.circle': 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 11v5M12 8h.01',
  'mic': 'M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM6 11a6 6 0 0 0 12 0M12 17v4',
  'mic.fill': 'M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM6 11a6 6 0 0 0 12 0M12 17v4',
  'headphones': 'M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v6H4zM17 14h3v6h-3z',
  'questionmark.circle': 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .8-1 1.7M12 17h.01',
  'heart': 'M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z',
  'arrow.counterclockwise': 'M4 10a8 8 0 1 1 2 6M4 4v6h6',
  'opticaldisc': 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4z',
  'person': 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM5 20a7 7 0 0 1 14 0',
  'doc.on.doc': 'M9 8h10v13H9zM5 16V3h10',
  'arrow.uturn.backward': 'M8 7l-4 4 4 4M4 11h11a5 5 0 0 1 0 10h-3',
  'scissors': 'M6 6a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM6 13a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM8 9.5L20 4M8 14.5L20 20M12 12l3-1.4',
  'crop': 'M7 2v15h15M2 7h15v15',
  'line.diagonal': 'M5 19L19 5',
  'doc.on.clipboard': 'M9 5H6v16h12V5h-3M9 3h6v4H9z',
  'checkmark': 'M5 13l4 4L19 7',
  'waveform.path': 'M3 12h3l2-6 3 12 3-9 2 3h5',
  'square.and.pencil': 'M4 6h8M4 6v14h14v-8M19 3l2 2-9 9H10v-2z',
  'folder': 'M3 6h6l2 2h10v12H3z',
  'airplayaudio': 'M6 16a8 8 0 1 1 12 0M12 14l5 7H7z',
  'message.fill': 'M4 5h16v11H9l-5 4z',
  'envelope.fill': 'M3 6h18v12H3zM3 7l9 6 9-6',
}
defineProps<{ name: string; size?: number; fill?: boolean }>()
</script>

<template>
  <svg :width="size ?? 14" :height="size ?? 14" viewBox="0 0 24 24" :fill="fill ? 'currentColor' : 'none'" stroke="currentColor" :stroke-width="fill ? 0 : 1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path :d="PATHS[name] ?? PATHS['ellipsis']" />
  </svg>
</template>

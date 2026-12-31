import { reactive } from 'vue'
import { splash, type Shot } from '@/scenes'

/** The one phone's state. Pages set the shot; the app shell draws it.
 *  `side` is where it sits (guide: left, home: right) and the shell glides it across on a page change.
 *  `lift` moves it vertically so the home page can keep it inside its story section. */
export const stage = reactive<{ shot: Shot; visible: boolean; side: 'left' | 'right'; lift: number; slide: string | null }>({
  shot: splash, visible: false, side: 'left', lift: 0, slide: null,
})

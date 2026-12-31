import { reactive } from 'vue'

/** The tip jar panel in the corner: a small pill until opened, then a tall card.
 *  `shown` lets a page hold the pill back (the home page shows it once the hero is passed). */
export const tipjar = reactive({ open: false, hidden: false, shown: true })

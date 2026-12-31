import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import TopicView from '@/views/TopicView.vue'
import { TOPICS } from '@/guide'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/docs/:id', name: 'topic', component: TopicView },
    { path: '/legal', redirect: '/privacy' },
    { path: '/privacy', name: 'privacy', component: () => import('@/views/LegalView.vue'), meta: { title: 'Privacy Policy', tab: 'privacy' } },
    { path: '/terms', name: 'terms', component: () => import('@/views/LegalView.vue'), meta: { title: 'Terms of Use', tab: 'terms' } },
    { path: '/legal/tips', name: 'tips', component: () => import('@/views/LegalView.vue'), meta: { title: 'Tip Jar terms', tab: 'tips' } },
    ...(import.meta.env.DEV ? [{ path: '/__mock', name: 'mock', component: () => import('@/views/MockPreview.vue') }] : []),
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
  scrollBehavior(to, from, saved) {
    if (saved) return saved
    // Topic pages handle their own #slide jumps; everything else starts at the top.
    if (to.hash && to.name !== 'topic') return { el: to.hash, top: 0 }
    return { top: 0 }
  },
})

router.afterEach((to) => {
  const base = '4TRACK — User guide'
  const topic = to.name === 'topic' ? TOPICS.find((t) => t.id === to.params.id) : null
  const title = (to.meta.title as string | undefined) ?? topic?.title
  document.title = title ? `${title} — 4TRACK` : base
})

export default router

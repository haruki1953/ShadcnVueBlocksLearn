import { createRouter, createWebHistory } from 'vue-router'
import { getBlock } from '@/data/blocks'

const BASE_TITLE = 'shadcn-vue Blocks 陈列馆'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'blocks-index',
      component: () => import('@/pages/BlocksIndexPage.vue'),
    },
    {
      path: '/blocks/:name',
      name: 'block-view',
      component: () => import('@/pages/BlockViewPage.vue'),
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/',
    },
  ],
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition)
      return savedPosition
    if (to.hash)
      return { el: to.hash, behavior: 'smooth' }
    return { top: 0 }
  },
})

router.afterEach((to) => {
  if (to.name === 'blocks-index') {
    document.title = `${BASE_TITLE} · new-york-v4`
    return
  }
  if (to.name === 'block-view') {
    const meta = getBlock(String(to.params.name ?? ''))
    document.title = meta ? `${meta.title} · ${BASE_TITLE}` : `未找到页面 · ${BASE_TITLE}`
    return
  }
  document.title = BASE_TITLE
})

export default router

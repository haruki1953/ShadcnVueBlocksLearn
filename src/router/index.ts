import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'blocks-index',
      component: () => import('@/pages/BlocksIndexPage.vue'),
    },
  ],
})

export default router

import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'menu',
      component: () => import('../pages/MenuPage.vue'),
    },
    {
      path: '/levels',
      name: 'levels',
      component: () => import('../pages/LevelSelectPage.vue'),
    },
    {
      path: '/play/:level',
      name: 'play',
      component: () => import('../pages/GamePage.vue'),
    },
    {
      path: '/help',
      name: 'help',
      component: () => import('../pages/HelpPage.vue'),
    },
    // Unknown URLs used to render an empty page
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
})

export default router

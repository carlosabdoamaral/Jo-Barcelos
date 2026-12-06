import { ViteSSG } from 'vite-ssg'
import type { RouteRecordRaw } from 'vue-router'
import App from './App.vue'
import './styles/tokens.css'
import './styles/base.css'

const routes: RouteRecordRaw[] = [
  { path: '/', component: () => import('./pages/index.vue') },
  { path: '/privacidade', component: () => import('./pages/privacidade.vue') },
]

export const createApp = ViteSSG(App, {
  routes,
  base: import.meta.env.BASE_URL,
  scrollBehavior: (to) => (to.hash ? { el: to.hash } : { top: 0 }),
})

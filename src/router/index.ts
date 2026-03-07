import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw, RouteLocationNormalized, NavigationGuard } from 'vue-router'
import { useUserStore } from '@/stores/user.ts'

const checkAuth: NavigationGuard = (to)=> {
  const userStore = useUserStore()
  if (!userStore.userId){
    return {name: 'Auth'}
  }
  else return true
}

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'Home',
    component: ()=> import('@/views/PageHome.vue'),
  },
  {
    path: '/settings',
    name: 'Settings',
    component: ()=> import('@/views/PageSettings.vue'),
    beforeEnter: checkAuth
  },
  {
    path: '/statistics',
    name: 'Statistics',
    component: ()=> import('@/views/PageStatistics.vue'),
    beforeEnter: checkAuth
  },
  {
    path: '/task/:id',
    name: 'Task',
    component: ()=> import('@/views/PageTasks.vue'),
    beforeEnter: checkAuth
  },
  {
    path: '/list',
    name: 'List',
    component: ()=> import('@/views/PageList.vue'),
    beforeEnter: checkAuth
  },
  {
    path: '/auth',
    name: 'Auth',
    component: ()=> import('@/views/PageAuth.vue'),
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: routes,
})

export default router

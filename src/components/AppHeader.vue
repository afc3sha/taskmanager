<script setup lang="ts">
import { computed, ref, unref } from 'vue'
import type { ComputedRef } from 'vue'
import { useUserStore } from '@/stores/user.ts'
import router from '@/router'
const userStore = useUserStore()

const onSignOut = async () => {
  userStore.signOut()
  await router.push('/')
}
interface IMenuItems {
  label?: string
  icon?: string
  path?: string
  show?: ComputedRef<boolean>
  separator?: boolean
  command?: () => void | Promise<void>
}
const menu = ref()
const items = ref<IMenuItems[]>([
  {
    label: 'Add new task',
    icon: 'pi pi-plus',
    path: '/new-task',
    show: computed((): boolean => !!userStore.userId),
  },
  {
    label: 'My tasks',
    icon: 'pi pi-calendar',
    path: '/my-tasks',
    show: computed((): boolean => !!userStore.userId),
  },
  {
    separator: true,
    show: computed((): boolean => !!userStore.userId),
  },
  {
    label: 'Sign Up',
    icon: 'pi pi-user-plus',
    path: '/sign-up',
    show: computed((): boolean => !userStore.userId),
  },
  {
    label: 'Log In',
    icon: 'pi pi-sign-in',
    path: '/log-in',
    show: computed((): boolean => !userStore.userId),
  },
  {
    label: 'Settings',
    icon: 'pi pi-cog',
    path: '/settings',
    show: computed((): boolean => !!userStore.userId),
  },
  {
    label: 'Sign Out',
    icon: 'pi pi-sign-out',
    show: computed((): boolean => !!userStore.userId),
    command: () => onSignOut(),
  },
  {
    label: 'About',
    icon: 'pi pi-question',
    path: '/about',
  },
])

const visibleItems = computed(() =>
  items.value.filter((item) => item.show === undefined || unref(item.show)),
)

const toggleMenu = (event: Event) => {
  menu.value.toggle(event)
}
</script>
<template>
  <header class="app-header">
    <div class="header-content">
      <div class="header-label">Task Manager</div>
      <div class="header-menu">
        <Button
          type="button"
          icon="pi pi-user"
          @click="toggleMenu"
          aria-haspopup="true"
          aria-controls="overlay_menu"
          :size="'large'"
        />
        <Menu ref="menu" id="overlay_menu" :model="visibleItems" :popup="true" />
      </div>
    </div>
  </header>
</template>
<style scoped>
.app-header {
  background-color: #1e293b;
  border-bottom: 1px solid #334155;
  margin: 0;
}
.header-content {
  display: flex;
  justify-content: space-between;
  padding: 1rem 1rem;
}
.header-label {
  align-self: center;
  font-size: 1.5rem;
}
</style>

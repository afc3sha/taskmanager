<script setup lang="ts">
import { computed, ref, unref } from 'vue'
import type { ComputedRef } from 'vue'
import { useUserStore } from '@/stores/user.ts'
import router from '@/router'
const userStore = useUserStore()

interface IMenuItems {
  label: string
  icon: string
  path: string
  show: ComputedRef<boolean>
}
const menu = ref()
const items = ref<IMenuItems[]>([
  {
    label: 'Add new task',
    icon: 'pi pi-plus',
    path: '/',
    show: computed((): boolean => !!userStore.userId),
  },
  {
    label: 'My tasks',
    icon: 'pi pi-calendar',
    path: '/list',
    show: computed((): boolean => !!userStore.userId),
  },
  {
    label: 'Sign Up',
    icon: 'pi pi-user-plus',
    path: '/auth',
    show: computed((): boolean => !userStore.userId),
  },
  {
    label: 'Statistics',
    icon: 'pi pi-chart-pie',
    path: '/statistics',
    show: computed((): boolean => !!userStore.userId),
  },
  {
    label: 'Settings',
    icon: 'pi pi-cog',
    path: '/settings',
    show: computed((): boolean => !!userStore.userId),
  },
])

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
        <Menu ref="menu" class="menu" id="overlay_menu" :model="items" :popup="true">
          <template #item="{ item, props }">
            <template v-if="item.show">
              <router-link :to="item.path" v-bind="props.action">
                <span :class="item.icon" class="p-menuitem-icon" />
                <span class="ml-2">{{ item.label }}</span>
              </router-link>
            </template>
          </template>

          <template #end>
            <span v-if="userStore.userId" @click="userStore.userId=''" class="menu-exit">
              <span class="pi pi-sign-out p-menuitem-icon"></span>
              <span class="ml-2">Выход</span>
            </span>
          </template>
        </Menu>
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
.menu {
  margin: 30px 0;
}
.menu-exit{
  margin: 30px
}
</style>

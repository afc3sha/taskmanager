<script setup lang="ts">
import { ref } from 'vue'

const menu = ref()
const items = ref([
  {
    label: 'Add new task',
    icon: 'pi pi-plus',
    path: '/new-task',
  },
  {
    label: 'My tasks',
    icon: 'pi pi-calendar',
    path: '/my-tasks',
  },
  {
    separator: true,
  },
  {
    label: 'Sign Up',
    icon: 'pi pi-user-plus',
    path: '/sign-up',
  },
  {
    label: 'Log In',
    icon: 'pi pi-sign-in',
    path: '/log-in',
  },
  {
    label: 'Settings',
    icon: 'pi pi-cog',
    path: '/settings',
  },
  {
    label: 'Sign Out',
    icon: 'pi pi-sign-out',
  },
  {
    label: 'About',
    icon: 'pi pi-question',
    path: '/about',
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
        <Menu ref="menu" id="overlay_menu" :model="items" :popup="true" />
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

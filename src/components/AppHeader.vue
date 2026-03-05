<script setup lang="ts">
import { ref } from 'vue'
const menu = ref()
const items = ref([
  {
    label: 'Sign Up',
    icon: 'pi pi-user-plus',
    path: '/',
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
          icon="pi pi-ellipsis-v"
          @click="toggleMenu"
          aria-haspopup="true"
          aria-controls="overlay_menu"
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

}
</style>

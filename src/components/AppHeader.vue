<script setup lang="ts">
import { ref } from 'vue'
import AsideMenu from '@/components/AsideMenu.vue'
const menuOpen = ref(false)
</script>
<template>
  <header class="app-header">
    <div class="header-content">
      <div class="header-label">Task Manager</div>
      <div class="header-action">
        <button @click="menuOpen = true">☰</button>
        <AsideMenu v-model="menuOpen"/>
      </div>
    </div>
  </header>
</template>
<style scoped>
.app-header {
  background-color: var(--color-primary);
  height: 5%;
}
.header-content {
  display: flex;
  justify-content: space-between;
  padding: 1rem 1rem;
}
</style>

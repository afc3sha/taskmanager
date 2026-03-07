<script setup lang="ts">
import { computed, type ComputedRef, ref } from 'vue'

import { useUserStore } from '@/stores/user.ts'

const props = defineProps({
  modelValue: Boolean,
})

const emit = defineEmits(['update:modelValue'])

const closeMenu = () => {
  emit('update:modelValue', false)
}

const userStore = useUserStore()
interface IMenuItems {
  label: string
  path: string
  show: ComputedRef<boolean>
}

const items = ref<IMenuItems[]>([
  {
    label: 'Add new task',
    path: '/',
    show: computed((): boolean => !!userStore.userId),
  },
  {
    label: 'My tasks',
    path: '/list',
    show: computed((): boolean => !!userStore.userId),
  },
  {
    label: 'Sign Up',
    path: '/auth',
    show: computed((): boolean => !userStore.userId),
  },
  {
    label: 'Statistics',
    path: '/statistics',
    show: computed((): boolean => !!userStore.userId),
  },
  {
    label: 'Settings',
    path: '/settings',
    show: computed((): boolean => !!userStore.userId),
  },
])

const visibleItems = computed(() => items.value.filter((item) => item.show.valueOf()))
</script>
<template>
  <div v-if="modelValue" class="overlay" @click="closeMenu"></div>
  <aside :class="['aside', { open: modelValue }]">
    <button @click="closeMenu">✕</button>
    <nav class="aside-menu-nav">
      <ul class="aside-menu__nav__list">
        <li v-for="item in visibleItems" :key="item.path" class="aside-menu__item">
          <RouterLink :to="item.path" @click="closeMenu">
            <span>{{ item.label }}</span>
          </RouterLink>
        </li>
        <li v-if="userStore.userId">
          <span @click="userStore.userId = ''; closeMenu">Log out</span>
        </li>
      </ul>
    </nav>
  </aside>
</template>
<style scoped>
.aside {
  position: fixed;
  top: 0;
  right: 0;
  width: 40vw;
  height: 100vh;
  background: var(--color-primary-900);
  color: white;
  padding: 20px;

  transform: translateX(+100%);
  transition: transform 0.3s ease;

  z-index: 1000;
}

.aside.open {
  transform: translateX(0);
}

.overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
  z-index: 999;
}
</style>

<script setup lang="ts">
import { computed, ref } from 'vue'
const isLogin = ref<boolean>(true)

const titleText = computed(() => {
  return isLogin.value ? 'Вход' : 'Регистрация'
})
const contentText = computed(() => {
  return isLogin.value ? 'Зарегистрироваться' : 'Войти в аккаунт'
})
</script>
<template>
  <div class="container">
    <header class="header">
      <h1>{{ titleText }}</h1>
    </header>

    <main class="main">
      <div class="input-group">
        <span>Почта</span>
        <input type="text" />
      </div>
      <div class="input-group">
        <span>Пароль</span>
        <input type="text" />
      </div>
    </main>

    <footer class="footer">
      <span>{{ contentText }}</span>
    </footer>
  </div>
</template>
<style scoped>
.container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  text-align: center;
}
.main {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  border-bottom: 1px solid var(--color-primary);
}
.input-group {
  display: flex;
  gap: 10px;
  justify-content: space-between;
}
</style>

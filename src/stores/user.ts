import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useUserStore = defineStore('user', () => {
  const userId = ref<string>('hhjhj')
  const signOut = ()=>{
    userId.value = ''
  }
  return { userId, signOut }
})


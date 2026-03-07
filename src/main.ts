import { createApp } from 'vue'
import { createPinia } from 'pinia'
import '@/assets/base.css'
import '@/presets/light-theme.css'
import { initializeApp } from 'firebase/app'

import App from './App.vue'
import router from './router'
import 'primeicons/primeicons.css'


import { firebaseConfig } from '@/services/api.ts'

initializeApp(firebaseConfig);

const app = createApp(App)

app.use(createPinia())
app.use(router)


app.mount('#app')

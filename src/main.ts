import { createApp } from 'vue'
import { createPinia } from 'pinia'
import './assets/base.css'

import App from './App.vue'
import router from './router'

import PrimeVue from 'primevue/config'
import Aura from '@primeuix/themes/aura'
import 'primeicons/primeicons.css'

import Button from 'primevue/button'
import Menu from 'primevue/menu'


const app = createApp(App)
app.use(PrimeVue, {
  theme: {
    preset: Aura,
    options: {
      prefix: 'p',
      darkModeSelector: 'system',
      cssLayer: false,
    },
  },
})
app.use(createPinia())
app.use(router)

app.component('Button', Button)
app.component('Menu', Menu)


app.mount('#app')

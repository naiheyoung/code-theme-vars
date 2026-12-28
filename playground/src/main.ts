import { createApp } from 'vue'
import App from './App.vue'
import { createPinia } from 'pinia'
import { router } from './router'
import { createHead } from '@unhead/vue/client'

import '@unocss/reset/tailwind-v4.css'
import 'virtual:uno.css'
import '~/assets/css/index.css'
import 'code-theme-vars'

const app = createApp(App)
const head = createHead()
const pinia = createPinia()
app.use(router).use(head).use(pinia)
app.mount('#root')

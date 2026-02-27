import { createApp } from 'vue'
import { createPinia } from 'pinia'

import './style.css'
import App from './App.vue'
import router from './router/index'
import toast from './plugins/toast'
import { createAppI18n } from './i18n/index'

const app = createApp(App)
app.use(createPinia())
app.use(router)
app.use(createAppI18n())
app.use(toast)

app.mount('#app')

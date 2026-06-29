import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import { router } from './router'
import { useThemeStore } from './stores/useThemeStore'
import './style.css'

const app = createApp(App)
app.use(createPinia())
app.use(router)

// Apply theme as soon as Pinia is ready
useThemeStore().apply()

app.mount('#app')

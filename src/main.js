import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './router'
import { useAuth } from './composables/useAuth'

const app = createApp(App)

// Initialize Firebase Auth state listener and wait for it
const { initAuth } = useAuth()
await initAuth()

app.use(router).mount('#app')

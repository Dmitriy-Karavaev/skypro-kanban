import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './assets/main.css'
import { applyTheme } from './lib/theme'

const savedTheme = localStorage.getItem('theme') || 'light'
applyTheme(savedTheme === 'dark')

createApp(App).use(router).mount('#app')

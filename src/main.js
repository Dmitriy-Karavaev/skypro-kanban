import { createApp, watch } from 'vue'
import { useDark } from '@vueuse/core'
import App from './App.vue'
import router from './router'
import './assets/main.css'
import { theme, darkTheme } from './lib/theme'

const isDark = useDark()

function applyTheme() {
  const palette = isDark.value ? darkTheme : theme
  for (const [name, value] of Object.entries(palette)) {
    document.documentElement.style.setProperty(`--${name}`, value)
  }
}

applyTheme()
watch(isDark, applyTheme)

createApp(App).use(router).mount('#app')

import { defineStore } from 'pinia'
import { ref, watch } from 'vue'

const KEY = 'tino.theme.v1'

export type ThemeMode = 'light' | 'dark'

export const useThemeStore = defineStore('theme', () => {
  const mode = ref<ThemeMode>((localStorage.getItem(KEY) as ThemeMode) ?? 'light')

  function apply() {
    const root = document.documentElement
    root.classList.remove('light', 'dark')
    if (mode.value === 'dark') {
      root.classList.add('dark')
    } else {
      root.classList.add('light')
    }
  }

  function setMode(next: ThemeMode) {
    mode.value = next
    localStorage.setItem(KEY, next)
    apply()
  }

  function toggle() {
    setMode(mode.value === 'dark' ? 'light' : 'dark')
  }

  watch(mode, apply, { immediate: false })

  return { mode, setMode, toggle, apply }
})

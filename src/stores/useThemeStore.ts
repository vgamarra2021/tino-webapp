import { defineStore } from 'pinia'
import { ref, watch } from 'vue'

const KEY = 'tino.theme.v1'

export type ThemeMode = 'auto' | 'light' | 'dark'

export const useThemeStore = defineStore('theme', () => {
  const mode = ref<ThemeMode>((localStorage.getItem(KEY) as ThemeMode) ?? 'auto')
  const userOverridden = ref<boolean>(!!localStorage.getItem(KEY))

  function apply() {
    const root = document.documentElement
    root.classList.remove('light', 'dark')
    if (mode.value === 'light') root.classList.add('light')
    else if (mode.value === 'dark') root.classList.add('dark')
    // 'auto' relies on prefers-color-scheme
  }

  function setMode(next: ThemeMode) {
    mode.value = next
    userOverridden.value = true
    localStorage.setItem(KEY, next)
    apply()
  }

  function toggle() {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    const isDark = mode.value === 'dark' || (mode.value === 'auto' && prefersDark)
    setMode(isDark ? 'light' : 'dark')
  }

  watch(mode, apply, { immediate: false })

  return { mode, userOverridden, setMode, toggle, apply }
})

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAlertsStore } from '@/stores/useAlertsStore'
import { useThemeStore } from '@/stores/useThemeStore'
import AppWordmark from '@/components/brand/AppWordmark.vue'

const props = defineProps<{ title: string }>()

const route = useRoute()
const router = useRouter()
const alerts = useAlertsStore()
const theme = useThemeStore()

const showBack = computed(() => {
  return route.name !== 'home' && route.name !== 'search' && route.name !== 'shopping-list' && route.name !== 'savings' && route.name !== 'profile'
})

function goBack() {
  if (window.history.length > 1) router.back()
  else router.push('/')
}
</script>

<template>
  <header class="sticky top-0 z-30 pt-safe">
    <div class="px-4 pt-3 pb-2 flex items-center gap-3 backdrop-blur-md bg-[color:var(--color-surface)]/85 border-b border-[color:var(--color-border-soft)]">
      <button
        v-if="showBack"
        type="button"
        class="size-10 -ml-1 rounded-full grid place-items-center text-[color:var(--color-text-primary)] hover:bg-[color:var(--color-surface-sunk)] transition"
        aria-label="Volver"
        @click="goBack"
      >
        <svg viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M19 12H5" />
          <path d="m12 19-7-7 7-7" />
        </svg>
      </button>

      <RouterLink
        v-else
        to="/"
        class="-ml-1 flex items-center transition hover:opacity-80"
        aria-label="Inicio"
      >
        <AppWordmark :height="24" />
      </RouterLink>

      <h1 v-if="showBack" class="flex-1 min-w-0 truncate text-base font-semibold text-[color:var(--color-text-primary)]">
        {{ props.title }}
      </h1>

      <div v-else class="flex-1" />

      <button
        type="button"
        class="size-10 rounded-full grid place-items-center text-[color:var(--color-text-secondary)] hover:bg-[color:var(--color-surface-sunk)] transition"
        :aria-label="theme.mode === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'"
        @click="theme.toggle()"
      >
        <svg v-if="theme.mode === 'dark'" viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
        </svg>
        <svg v-else viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
      </button>

      <button
        type="button"
        class="size-10 rounded-full grid place-items-center relative text-[color:var(--color-text-secondary)] hover:bg-[color:var(--color-surface-sunk)] transition"
        aria-label="Ver alertas"
        @click="router.push('/alertas')"
      >
        <svg viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
          <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
        </svg>
        <span
          v-if="alerts.unreadCount > 0"
          class="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 grid place-items-center text-[10px] font-bold rounded-full bg-sole-500 text-white"
        >{{ alerts.unreadCount }}</span>
      </button>
    </div>
  </header>
</template>

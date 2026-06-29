<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'

defineProps<{ unread: number }>()

const route = useRoute()
const router = useRouter()

const items = computed(() => [
  { name: 'home',     label: 'Inicio', icon: 'home' },
  { name: 'search',   label: 'Comparar', icon: 'search' },
  { name: 'shopping-list', label: 'Lista', icon: 'list' },
  { name: 'savings',  label: 'Ahorro', icon: 'savings' },
  { name: 'profile',  label: 'Yo', icon: 'user' },
])

function isActive(name: string) {
  return route.name === name
}
</script>

<template>
  <nav
    class="sticky bottom-0 z-30 pb-safe bg-[color:var(--color-surface)]/95 backdrop-blur-md border-t border-[color:var(--color-border-soft)]"
    aria-label="Navegación principal"
  >
    <ul class="grid grid-cols-5 px-2 pt-1.5 pb-1.5 max-w-[440px] mx-auto">
      <li v-for="item in items" :key="item.name" class="flex">
        <button
          type="button"
          class="flex-1 min-w-0 flex flex-col items-center justify-center gap-0.5 py-1.5 px-1 rounded-2xl transition"
          :class="isActive(item.name)
            ? 'text-[color:var(--color-tino-700)]'
            : 'text-[color:var(--color-text-muted)] hover:text-[color:var(--color-text-secondary)]'"
          :aria-current="isActive(item.name) ? 'page' : undefined"
          :aria-label="item.label"
          @click="router.push({ name: item.name })"
        >
          <span
            class="relative size-9 grid place-items-center rounded-2xl transition"
            :class="isActive(item.name) ? 'bg-[color:var(--color-tino-100)]' : ''"
          >
            <!-- icons -->
            <svg v-if="item.icon === 'home'" viewBox="0 0 24 24" class="size-5" :stroke-width="isActive(item.name) ? 2.4 : 1.8" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
              <path d="M3 12 12 3l9 9" /><path d="M5 10v10h14V10" />
            </svg>
            <svg v-else-if="item.icon === 'search'" viewBox="0 0 24 24" class="size-5" :stroke-width="isActive(item.name) ? 2.4 : 1.8" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" />
            </svg>
            <svg v-else-if="item.icon === 'list'" viewBox="0 0 24 24" class="size-5" :stroke-width="isActive(item.name) ? 2.4 : 1.8" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
              <path d="M8 6h13M8 12h13M8 18h13" /><circle cx="3.5" cy="6" r="1" fill="currentColor" /><circle cx="3.5" cy="12" r="1" fill="currentColor" /><circle cx="3.5" cy="18" r="1" fill="currentColor" />
            </svg>
            <svg v-else-if="item.icon === 'savings'" viewBox="0 0 24 24" class="size-5" :stroke-width="isActive(item.name) ? 2.4 : 1.8" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 1.5v3M12 19.5v3" />
              <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
            </svg>
            <svg v-else-if="item.icon === 'user'" viewBox="0 0 24 24" class="size-5" :stroke-width="isActive(item.name) ? 2.4 : 1.8" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" />
            </svg>
          </span>
          <span class="text-[10px] font-semibold tracking-tight">
            {{ item.label }}
          </span>
        </button>
      </li>
    </ul>
  </nav>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  state: 'comprar' | 'esperar' | 'dudar' | 'campana'
  confidence?: number
  size?: 'sm' | 'md' | 'lg'
  compact?: boolean
}>()

const config = computed(() => {
  switch (props.state) {
    case 'comprar':
      return {
        label: 'Comprar ahora',
        short: 'Comprar',
        icon: 'arrow-down',
        bg: 'bg-[color:var(--color-semantic-positive-soft)]',
        text: 'text-[color:var(--color-semantic-positive)]',
        dot: 'bg-[color:var(--color-semantic-positive)]',
        ring: 'ring-1 ring-[color:var(--color-semantic-positive)]/20',
      }
    case 'esperar':
      return {
        label: 'Esperar',
        short: 'Esperar',
        icon: 'clock',
        bg: 'bg-[color:var(--color-semantic-negative-soft)]',
        text: 'text-[color:var(--color-semantic-negative)]',
        dot: 'bg-[color:var(--color-semantic-negative)]',
        ring: 'ring-1 ring-[color:var(--color-semantic-negative)]/20',
      }
    case 'dudar':
      return {
        label: 'Cuidado',
        short: 'Cuidado',
        icon: 'warning',
        bg: 'bg-[color:var(--color-semantic-warning-soft)]',
        text: 'text-[color:var(--color-semantic-warning)]',
        dot: 'bg-[color:var(--color-semantic-warning)]',
        ring: 'ring-1 ring-[color:var(--color-semantic-warning)]/20',
      }
    case 'campana':
      return {
        label: 'Mejor en campaña',
        short: 'Campaña',
        icon: 'megaphone',
        bg: 'bg-[color:var(--color-sole-100)]',
        text: 'text-[color:var(--color-sole-700)]',
        dot: 'bg-[color:var(--color-sole-500)]',
        ring: 'ring-1 ring-[color:var(--color-sole-500)]/20',
      }
  }
})

const sizeClass = computed(() => {
  if (props.compact) return 'h-6 text-[11px] px-2.5'
  switch (props.size) {
    case 'sm': return 'h-7 text-xs px-3'
    case 'lg': return 'h-10 text-sm px-4'
    default: return 'h-8 text-[13px] px-3.5'
  }
})
</script>

<template>
  <span
    :class="[
      'inline-flex items-center gap-1.5 rounded-full font-semibold tracking-tight whitespace-nowrap',
      sizeClass,
      config.bg,
      config.text,
      config.ring,
    ]"
  >
    <span :class="['size-1.5 rounded-full', config.dot]" />
    <svg v-if="config.icon === 'arrow-down'" viewBox="0 0 24 24" class="size-3.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M19 12l-7 7-7-7"/></svg>
    <svg v-else-if="config.icon === 'clock'" viewBox="0 0 24 24" class="size-3.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>
    <svg v-else-if="config.icon === 'warning'" viewBox="0 0 24 24" class="size-3.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M10.3 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><path d="M12 9v4M12 17h.01"/></svg>
    <svg v-else viewBox="0 0 24 24" class="size-3.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l18-8-3 18-5-7-3 5-2-8z"/></svg>
    <span>{{ compact ? config.short : config.label }}</span>
    <span v-if="confidence !== undefined && !compact" class="opacity-60 text-[10px] font-mono">·{{ confidence }}%</span>
  </span>
</template>

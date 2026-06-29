<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  amount: number
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'hero'
  original?: number
  emphasize?: boolean
  currency?: string
}>()

const sizes = {
  sm:   'text-sm',
  md:   'text-base',
  lg:   'text-xl',
  xl:   'text-2xl',
  hero: 'text-4xl',
} as const

const sizeClass = computed(() => sizes[props.size ?? 'md'])
const emphasize = computed(() => props.emphasize ?? true)
const currency = computed(() => props.currency ?? 'S/')

const formatted = computed(() => {
  return new Intl.NumberFormat('es-PE', {
    minimumFractionDigits: props.amount % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(props.amount)
})

const hasOriginal = computed(() => props.original !== undefined && props.original > props.amount)
const savingsPct = computed(() =>
  hasOriginal.value ? Math.round(((props.original ?? 0 - props.amount) / (props.original ?? 1)) * 100) : 0,
)
</script>

<template>
  <span class="inline-flex items-baseline gap-1.5">
    <span class="font-mono text-[0.7em] font-semibold opacity-70 tracking-tight">{{ currency }}</span>
    <span :class="['font-display font-semibold leading-none tracking-tight', sizeClass, emphasize ? 'text-[color:var(--color-text-primary)]' : 'text-[color:var(--color-text-secondary)]']">
      {{ formatted }}
    </span>
    <span
      v-if="hasOriginal"
      class="font-mono text-xs line-through text-[color:var(--color-text-muted)]"
    >
      {{ currency }}{{ new Intl.NumberFormat('es-PE', { minimumFractionDigits: 0, maximumFractionDigits: 2 }).format(props.original ?? 0) }}
    </span>
    <span
      v-if="hasOriginal"
      class="tino-chip !text-[10px] !h-5 !px-1.5 bg-[color:var(--color-sole-100)] !text-[color:var(--color-sole-700)] !border-transparent"
    >
      -{{ savingsPct }}%
    </span>
  </span>
</template>

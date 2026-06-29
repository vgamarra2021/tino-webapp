<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    name: string
    initials?: string
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
    ring?: boolean
  }>(),
  { size: 'md', ring: false },
)

const sizes = {
  xs: 'size-7 text-[11px]',
  sm: 'size-9 text-xs',
  md: 'size-11 text-sm',
  lg: 'size-14 text-base',
  xl: 'size-20 text-2xl',
} as const

const sizeClass = computed(() => sizes[props.size])
const initials = computed(() => {
  if (props.initials) return props.initials
  return props.name
    .split(' ')
    .map((n) => n[0])
    .filter(Boolean)
    .slice(0, 2)
    .join('')
    .toUpperCase()
})
</script>

<template>
  <span
    :class="[
      'inline-grid place-items-center rounded-full font-display font-semibold tracking-tight text-white shadow-sm',
      'bg-gradient-to-br from-sole-300 via-sole-500 to-sole-700',
      sizeClass,
      ring ? 'ring-2 ring-[color:var(--color-surface)]' : '',
    ]"
    :title="name"
    :aria-label="name"
  >
    {{ initials }}
  </span>
</template>

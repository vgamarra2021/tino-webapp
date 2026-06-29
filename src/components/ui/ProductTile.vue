<script setup lang="ts">
import { computed } from 'vue'
import type { Product } from '@/types'

const props = withDefaults(
  defineProps<{
    product: Product
    size?: 'sm' | 'md' | 'lg' | 'xl'
    rounded?: string
  }>(),
  { size: 'md', rounded: 'rounded-2xl' },
)

const sizes = {
  sm: 'size-12 text-2xl',
  md: 'size-16 text-3xl',
  lg: 'size-24 text-5xl',
  xl: 'size-32 text-6xl',
} as const

const gradient = computed(() => {
  switch (props.product.category) {
    case 'super':      return 'from-sole-100 to-sole-200'
    case 'farmacia':   return 'from-tino-100 to-tino-200'
    case 'tecnologia': return 'from-cream-200 to-cream-300'
    case 'moda':       return 'from-cream-100 to-cream-200'
    case 'hogar':      return 'from-tino-50 to-tino-100'
    case 'electro':    return 'from-sole-50 to-sole-100'
    case 'revender':   return 'from-sole-100 to-tino-100'
  }
})

const sizeClass = computed(() => sizes[props.size])
</script>

<template>
  <span
    :class="[
      'inline-grid place-items-center flex-shrink-0 bg-gradient-to-br shadow-[inset_0_0_0_1px_rgba(31,27,21,0.06)]',
      gradient,
      rounded,
      sizeClass,
    ]"
    :aria-label="product.name"
  >
    <span class="select-none drop-shadow-sm">{{ product.imageFallback }}</span>
  </span>
</template>

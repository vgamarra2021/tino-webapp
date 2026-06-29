<script setup lang="ts">
import { computed } from 'vue'
import { STORE_MAP } from '@/data/stores'

const props = withDefaults(
  defineProps<{
    storeId: string
    size?: 'xs' | 'sm' | 'md' | 'lg'
  }>(),
  { size: 'md' },
)

const store = computed(() => STORE_MAP[props.storeId])

const sizes = {
  xs: 'size-6 text-[10px]',
  sm: 'size-8 text-[11px]',
  md: 'size-10 text-xs',
  lg: 'size-12 text-sm',
} as const

const sizeClass = computed(() => sizes[props.size])
</script>

<template>
  <span
    v-if="store"
    :class="['inline-grid place-items-center rounded-xl font-bold tracking-tighter text-tino-800 shadow-sm ring-1 ring-black/5', sizeClass]"
    :style="{ backgroundColor: store.color }"
    :title="store.name"
    :aria-label="store.name"
  >
    {{ store.logoSeed }}
  </span>
</template>

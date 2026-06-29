<script setup lang="ts">
withDefaults(
  defineProps<{
    variant?: 'card' | 'sunk' | 'flat'
    padding?: 'none' | 'sm' | 'md' | 'lg'
    interactive?: boolean
    as?: string
  }>(),
  {
    variant: 'card',
    padding: 'md',
    interactive: false,
    as: 'div',
  },
)
</script>

<template>
  <component
    :is="as"
    :class="[
      'rounded-3xl relative overflow-hidden',
      variant === 'card' ? 'bg-[color:var(--color-surface-card)] border border-[color:var(--color-border-soft)]' : '',
      variant === 'sunk' ? 'bg-[color:var(--color-surface-sunk)]' : '',
      variant === 'flat' ? 'bg-transparent' : '',
      padding === 'sm' ? 'p-3' : '',
      padding === 'md' ? 'p-4' : '',
      padding === 'lg' ? 'p-5 sm:p-6' : '',
      padding === 'none' ? '' : '',
      interactive ? 'transition hover:shadow-[var(--shadow-md)] active:scale-[0.99]' : '',
    ]"
  >
    <slot />
  </component>
</template>

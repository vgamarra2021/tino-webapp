<script setup lang="ts">
import { computed } from 'vue'

type Variant = 'primary' | 'ghost' | 'soft' | 'outline' | 'danger'
type Size = 'sm' | 'md' | 'lg'

const props = withDefaults(
  defineProps<{
    variant?: Variant
    size?: Size
    fullWidth?: boolean
    disabled?: boolean
    iconOnly?: boolean
    ariaLabel?: string
    as?: 'button' | 'a'
    href?: string
    to?: string
    type?: 'button' | 'submit'
  }>(),
  {
    variant: 'primary',
    size: 'md',
    fullWidth: false,
    disabled: false,
    iconOnly: false,
    as: 'button',
    type: 'button',
  },
)

const base = 'inline-flex items-center justify-center gap-2 font-semibold tracking-tight select-none transition active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed'

const sizes: Record<Size, string> = {
  sm:  'h-9 px-3.5 text-[13px] rounded-full',
  md:  'h-11 px-5 text-sm rounded-full',
  lg:  'h-14 px-7 text-base rounded-full',
}

const variants: Record<Variant, string> = {
  primary: 'bg-[color:var(--color-sole-500)] text-white shadow-[var(--shadow-glow-sole)] hover:bg-[color:var(--color-sole-600)]',
  ghost:   'bg-transparent text-[color:var(--color-text-primary)] hover:bg-[color:var(--color-surface-sunk)]',
  soft:    'bg-[color:var(--color-tino-100)] text-[color:var(--color-tino-700)] hover:bg-[color:var(--color-tino-200)]',
  outline: 'bg-transparent text-[color:var(--color-text-primary)] border border-[color:var(--color-border-strong)] hover:bg-[color:var(--color-surface-sunk)]',
  danger:  'bg-[color:var(--color-semantic-negative-soft)] text-[color:var(--color-semantic-negative)] hover:bg-[#fcd9d9]',
}

const cls = computed(() => [
  base,
  sizes[props.size],
  variants[props.variant],
  props.fullWidth ? 'w-full' : '',
  props.iconOnly ? (props.size === 'sm' ? 'w-9 px-0' : props.size === 'lg' ? 'w-14 px-0' : 'w-11 px-0') : '',
])
</script>

<template>
  <button
    v-if="as === 'button'"
    :type="type"
    :class="cls"
    :disabled="disabled"
    :aria-label="ariaLabel"
  >
    <slot name="leading" />
    <slot />
    <slot name="trailing" />
  </button>
  <a
    v-else
    :class="cls"
    :href="href"
    :aria-label="ariaLabel"
  >
    <slot name="leading" />
    <slot />
    <slot name="trailing" />
  </a>
</template>

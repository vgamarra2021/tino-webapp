<script setup lang="ts">
withDefaults(
  defineProps<{
    tone?: 'neutral' | 'tino' | 'sole' | 'positive' | 'warning' | 'negative' | 'info'
    size?: 'sm' | 'md'
  }>(),
  { tone: 'neutral', size: 'sm' },
)
</script>

<template>
  <span
    :class="[
      'inline-flex items-center gap-1.5 rounded-full font-semibold tracking-tight whitespace-nowrap',
      size === 'sm' ? 'text-[11px] px-2.5 h-6' : 'text-xs px-3 h-7',
      tone === 'neutral' ? 'bg-[color:var(--color-surface-sunk)] text-[color:var(--color-text-secondary)] border border-[color:var(--color-border-soft)]' : '',
      tone === 'tino'    ? 'bg-[color:var(--color-tino-100)] text-[color:var(--color-tino-700)]' : '',
      tone === 'sole'    ? 'bg-[color:var(--color-sole-100)] text-[color:var(--color-sole-700)]' : '',
      tone === 'positive'? 'bg-[color:var(--color-semantic-positive-soft)] text-[color:var(--color-semantic-positive)]' : '',
      tone === 'warning' ? 'bg-[color:var(--color-semantic-warning-soft)] text-[color:var(--color-semantic-warning)]' : '',
      tone === 'negative'? 'bg-[color:var(--color-semantic-negative-soft)] text-[color:var(--color-semantic-negative)]' : '',
      tone === 'info'    ? 'bg-[color:var(--color-semantic-info-soft)] text-[color:var(--color-semantic-info)]' : '',
    ]"
  >
    <slot name="leading" />
    <slot />
    <slot name="trailing" />
  </span>
</template>

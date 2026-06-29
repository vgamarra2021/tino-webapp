<script setup lang="ts">
withDefaults(
  defineProps<{
    label?: string
    score?: number
    compact?: boolean
  }>(),
  { compact: false, label: 'Verificado' },
)
</script>

<template>
  <span
    class="inline-flex items-center gap-1.5 rounded-full font-semibold tracking-tight bg-[color:var(--color-tino-100)] text-[color:var(--color-tino-700)]"
    :class="compact ? 'text-[10px] h-5 px-1.5' : 'text-[11px] h-6 px-2.5'"
  >
    <svg viewBox="0 0 24 24" class="size-3" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
    <span>{{ label }}</span>
    <span v-if="score !== undefined" class="opacity-60 font-mono">·{{ score }}%</span>
  </span>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { BudgetCategory as BudgetCategoryType } from '@/types'

const props = defineProps<{ category: BudgetCategoryType }>()

const pct = computed(() => Math.min(100, (props.category.spent / props.category.limit) * 100))
const remaining = computed(() => Math.max(0, props.category.limit - props.category.spent))
const state = computed(() => {
  if (pct.value >= 90) return 'critical'
  if (pct.value >= 75) return 'warning'
  return 'ok'
})

const barColor = computed(() => {
  if (state.value === 'critical') return 'bg-[color:var(--color-semantic-negative)]'
  if (state.value === 'warning')  return 'bg-[color:var(--color-semantic-warning)]'
  return 'bg-[color:var(--color-tino-500)]'
})
</script>

<template>
  <div class="bg-[color:var(--color-surface-card)] border border-[color:var(--color-border-soft)] rounded-2xl p-3.5">
    <div class="flex items-center gap-3">
      <span class="size-10 rounded-xl grid place-items-center text-xl bg-[color:var(--color-surface-sunk)]">
        {{ category.emoji }}
      </span>
      <div class="flex-1 min-w-0">
        <div class="flex items-baseline justify-between">
          <h4 class="font-semibold text-sm text-[color:var(--color-text-primary)]">{{ category.label }}</h4>
          <span class="text-xs font-mono text-[color:var(--color-text-muted)]">
            S/{{ category.spent.toFixed(0) }} / S/{{ category.limit }}
          </span>
        </div>
        <div class="mt-1.5 h-1.5 rounded-full bg-[color:var(--color-surface-sunk)] overflow-hidden">
          <span
            :class="['block h-full rounded-full transition-all', barColor]"
            :style="{ width: `${pct}%` }"
          />
        </div>
        <div class="mt-1.5 flex items-center justify-between">
          <span class="text-[10px] text-[color:var(--color-text-muted)]">
            <span v-if="state === 'critical'" class="text-[color:var(--color-semantic-negative)] font-semibold">⚠️ Casi al límite</span>
            <span v-else-if="state === 'warning'" class="text-[color:var(--color-semantic-warning)] font-semibold">Ten cuidado</span>
            <span v-else>{{ pct.toFixed(0) }}% usado</span>
          </span>
          <span class="text-[10px] font-mono text-[color:var(--color-text-secondary)]">
            S/{{ remaining.toFixed(0) }} libre
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

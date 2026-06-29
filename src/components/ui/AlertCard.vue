<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import type { Alert } from '@/types'

const props = defineProps<{ alert: Alert }>()
const router = useRouter()

const config = computed(() => {
  const tones = {
    'price-drop':     { emoji: '📉', tone: 'positive' as const, label: 'Bajó de precio' },
    'fake-offer':     { emoji: '⚠️', tone: 'negative' as const, label: 'Oferta inflada' },
    'budget-warning': { emoji: '💸', tone: 'warning' as const,  label: 'Presupuesto' },
    'restock':        { emoji: '🟢', tone: 'positive' as const, label: 'Volvió el stock' },
    'campaign':       { emoji: '🎯', tone: 'sole' as const,     label: 'Próxima campaña' },
    'tip':            { emoji: '💡', tone: 'info' as const,     label: 'Tip Tino' },
    'wholesale':      { emoji: '💼', tone: 'warning' as const,  label: 'Reventa' },
  }
  return tones[props.alert.kind]
})

const when = computed(() => {
  const date = new Date(props.alert.date)
  const today = new Date('2026-06-28')
  const diff = (today.getTime() - date.getTime()) / 86_400_000
  if (diff < 1) return 'hoy'
  if (diff < 2) return 'ayer'
  return `hace ${Math.round(diff)}d`
})
</script>

<template>
  <button
    type="button"
    class="w-full text-left bg-[color:var(--color-surface-card)] border border-[color:var(--color-border-soft)] rounded-2xl p-3.5 flex gap-3 transition hover:shadow-[var(--shadow-sm)]"
    :class="alert.unread ? 'ring-1 ring-[color:var(--color-tino-300)]' : ''"
    @click="alert.cta && router.push(alert.cta.to)"
  >
    <span class="size-9 rounded-xl grid place-items-center text-lg flex-shrink-0"
      :class="[
        config.tone === 'positive' ? 'bg-[color:var(--color-semantic-positive-soft)]' : '',
        config.tone === 'negative' ? 'bg-[color:var(--color-semantic-negative-soft)]' : '',
        config.tone === 'warning'  ? 'bg-[color:var(--color-semantic-warning-soft)]' : '',
        config.tone === 'info'     ? 'bg-[color:var(--color-semantic-info-soft)]' : '',
        config.tone === 'sole'     ? 'bg-[color:var(--color-sole-100)]' : '',
      ]"
    >{{ config.emoji }}</span>

    <div class="flex-1 min-w-0">
      <div class="flex items-center gap-2 mb-0.5">
        <span class="text-[10px] font-bold uppercase tracking-wider"
          :class="[
            config.tone === 'positive' ? 'text-[color:var(--color-semantic-positive)]' : '',
            config.tone === 'negative' ? 'text-[color:var(--color-semantic-negative)]' : '',
            config.tone === 'warning'  ? 'text-[color:var(--color-semantic-warning)]' : '',
            config.tone === 'info'     ? 'text-[color:var(--color-semantic-info)]' : '',
            config.tone === 'sole'     ? 'text-[color:var(--color-sole-600)]' : '',
          ]"
        >{{ config.label }}</span>
        <span class="text-[10px] text-[color:var(--color-text-muted)]">· {{ when }}</span>
        <span v-if="alert.unread" class="ml-auto size-2 rounded-full bg-[color:var(--color-sole-500)]" />
      </div>
      <h4 class="font-semibold text-sm text-[color:var(--color-text-primary)] leading-tight">
        {{ alert.title }}
      </h4>
      <p class="text-xs text-[color:var(--color-text-secondary)] mt-1 leading-relaxed">
        {{ alert.body }}
      </p>
      <div v-if="alert.cta" class="mt-2 text-xs font-semibold text-[color:var(--color-tino-700)]">
        {{ alert.cta.label }} →
      </div>
    </div>
  </button>
</template>

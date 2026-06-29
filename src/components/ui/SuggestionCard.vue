<script setup lang="ts">
import type { AISuggestion } from '@/types'
import { useRouter } from 'vue-router'
import { useProductsStore } from '@/stores/useProductsStore'
import BaseCard from './BaseCard.vue'
import BaseChip from './BaseChip.vue'

const props = defineProps<{ suggestion: AISuggestion }>()
const products = useProductsStore()
const router = useRouter()

const product = products.getById(props.suggestion.productId)

const CONFIG_MAP = {
  wait:    { emoji: '⏳', label: 'Esperar',  color: 'negative' as const, blurb: 'Conviene esperar' },
  buy:     { emoji: '✅', label: 'Comprar',  color: 'positive' as const, blurb: 'Buen momento' },
  'switch-store': { emoji: '🔁', label: 'Cambiar tienda', color: 'info' as const, blurb: 'Mejor en otra tienda' },
  bundle:  { emoji: '📦', label: 'Bundle',   color: 'sole' as const,    blurb: 'Combo disponible' },
  wholesale: { emoji: '💼', label: 'Reventa', color: 'warning' as const, blurb: 'Oportunidad de negocio' },
}

const config = CONFIG_MAP[props.suggestion.kind]
</script>

<template>
  <BaseCard padding="md" class="flex flex-col gap-3">
    <div class="flex items-start gap-3">
      <span class="text-2xl">{{ config.emoji }}</span>
      <div class="flex-1 min-w-0">
        <div class="flex items-center gap-2 flex-wrap">
          <BaseChip :tone="config.color" size="sm">{{ config.label }}</BaseChip>
          <span class="text-[10px] text-[color:var(--color-text-muted)] font-mono">{{ suggestion.confidence }}% confianza</span>
        </div>
        <h4 class="mt-1.5 font-semibold text-sm text-[color:var(--color-text-primary)] leading-tight">
          {{ suggestion.title }}
        </h4>
        <p class="text-xs text-[color:var(--color-text-secondary)] mt-1 leading-relaxed">
          {{ suggestion.reason }}
        </p>
      </div>
    </div>

    <div v-if="suggestion.impact > 0" class="flex items-center justify-between -mt-1">
      <div class="text-xs text-[color:var(--color-text-muted)]">
        <span v-if="suggestion.kind === 'wholesale'">Ganancia estimada</span>
        <span v-else>Podrías ahorrar</span>
      </div>
      <div class="font-display text-lg font-semibold text-[color:var(--color-sole-600)]">
        S/{{ suggestion.impact.toFixed(2) }}
      </div>
    </div>

    <button
      v-if="product"
      type="button"
      class="text-xs font-semibold text-[color:var(--color-tino-700)] hover:underline text-left"
      @click="router.push(`/producto/${product.slug}`)"
    >
      Ver producto →
    </button>
  </BaseCard>
</template>

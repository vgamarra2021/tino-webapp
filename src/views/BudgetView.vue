<script setup lang="ts">
import { computed } from 'vue'
import { useUserStore } from '@/stores/useUserStore'
import BaseCard from '@/components/ui/BaseCard.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import BaseChip from '@/components/ui/BaseChip.vue'
import BudgetRow from '@/components/ui/BudgetRow.vue'
import PriceTag from '@/components/ui/PriceTag.vue'

const user = useUserStore()

const summary = computed(() => {
  const remaining = user.totalRemaining
  const daysLeft = 3 // 28 jun, fin de mes = 3 días
  const dailyBudget = remaining / daysLeft
  return { remaining, daysLeft, dailyBudget }
})
</script>

<template>
  <div class="flex-1 min-h-0 overflow-y-auto pb-6">
    <section class="px-5 pt-4">
      <h2 class="font-display text-2xl font-semibold text-[color:var(--color-tino-800)]">Presupuesto del hogar</h2>
      <p class="text-sm text-[color:var(--color-text-secondary)] mt-1">Junio 2026 · 3 días restantes</p>
    </section>

    <!-- Summary card -->
    <section class="px-5 mt-4">
      <BaseCard variant="card" padding="lg" class="relative overflow-hidden">
        <div class="absolute -bottom-12 -right-12 size-40 rounded-full bg-[color:var(--color-tino-200)] opacity-40 blur-2xl" />
        <div class="relative grid grid-cols-3 gap-3 text-center">
          <div>
            <p class="text-[10px] uppercase tracking-wider font-bold text-[color:var(--color-text-muted)]">Disponible</p>
            <PriceTag :amount="summary.remaining" size="lg" />
          </div>
          <div class="border-x border-[color:var(--color-border-soft)]">
            <p class="text-[10px] uppercase tracking-wider font-bold text-[color:var(--color-text-muted)]">Por día</p>
            <PriceTag :amount="summary.dailyBudget" size="lg" />
          </div>
          <div>
            <p class="text-[10px] uppercase tracking-wider font-bold text-[color:var(--color-text-muted)]">Gastado</p>
            <PriceTag :amount="user.totalSpent" size="lg" :emphasize="false" />
          </div>
        </div>
        <div class="mt-4 h-2 rounded-full bg-[color:var(--color-surface-sunk)] overflow-hidden">
          <span class="block h-full rounded-full bg-gradient-to-r from-tino-400 to-tino-600" :style="{ width: `${user.monthProgress}%` }" />
        </div>
        <p class="text-[10px] text-center text-[color:var(--color-text-muted)] mt-1.5">
          {{ user.monthProgress.toFixed(0) }}% del presupuesto usado
        </p>
      </BaseCard>
    </section>

    <!-- Tip -->
    <section class="px-5 mt-4">
      <BaseCard variant="sunk" padding="md" class="flex items-center gap-3">
        <span class="size-10 rounded-2xl bg-[color:var(--color-sole-200)] grid place-items-center text-xl">💡</span>
        <div class="flex-1 min-w-0">
          <p class="text-xs font-semibold text-[color:var(--color-text-primary)]">Tip de Tino</p>
          <p class="text-[11px] text-[color:var(--color-text-secondary)] mt-0.5 leading-relaxed">
            Te quedan <strong class="text-[color:var(--color-sole-600)]">S/308 para súper</strong>. El aceite Primor está en su mejor precio (Mass). Es buen momento para reponer.
          </p>
        </div>
      </BaseCard>
    </section>

    <!-- Categories -->
    <section class="px-5 mt-6">
      <header class="flex items-center justify-between mb-3">
        <h3 class="font-display text-base font-semibold text-[color:var(--color-text-primary)]">Por categoría</h3>
        <BaseChip tone="neutral" size="sm">{{ user.budget.length }}</BaseChip>
      </header>
      <div class="flex flex-col gap-2.5">
        <BudgetRow
          v-for="b in user.budget"
          :key="b.id"
          :category="b"
        />
      </div>
    </section>

    <!-- Goals recap -->
    <section class="px-5 mt-6">
      <header class="mb-3">
        <h3 class="font-display text-base font-semibold text-[color:var(--color-text-primary)]">Metas de ahorro</h3>
        <p class="text-xs text-[color:var(--color-text-secondary)]">Tino separa 10% de cada compra inteligente a tus metas.</p>
      </header>
      <div class="grid grid-cols-3 gap-2.5">
        <BaseCard v-for="g in user.persona.goals" :key="g.id" padding="md" class="text-center">
          <span class="text-3xl block">{{ g.emoji }}</span>
          <p class="text-[10px] text-[color:var(--color-text-muted)] mt-1 line-clamp-1">{{ g.label }}</p>
          <p class="font-display text-base font-semibold text-[color:var(--color-tino-700)] mt-1">
            {{ Math.round((g.saved / g.amount) * 100) }}%
          </p>
          <p class="text-[10px] font-mono text-[color:var(--color-text-muted)] mt-0.5">S/{{ g.saved.toFixed(0) }}</p>
        </BaseCard>
      </div>
    </section>

    <section class="px-5 mt-6">
      <BaseCard variant="sunk" padding="md">
        <p class="text-xs font-semibold text-[color:var(--color-text-primary)] mb-2">Tu presupuesto vs. el mes pasado</p>
        <div class="space-y-2">
          <div class="flex items-center gap-3 text-xs">
            <span class="w-24 text-[color:var(--color-text-secondary)]">Súper</span>
            <div class="flex-1 h-2 rounded-full bg-[color:var(--color-surface-card)] overflow-hidden">
              <span class="block h-full rounded-full bg-[color:var(--color-tino-500)]" style="width: 68%" />
            </div>
            <span class="font-mono text-[10px] text-[color:var(--color-text-muted)]">-12% vs may</span>
          </div>
          <div class="flex items-center gap-3 text-xs">
            <span class="w-24 text-[color:var(--color-text-secondary)]">Tecnología</span>
            <div class="flex-1 h-2 rounded-full bg-[color:var(--color-surface-card)] overflow-hidden">
              <span class="block h-full rounded-full bg-[color:var(--color-sole-500)]" style="width: 40%" />
            </div>
            <span class="font-mono text-[10px] text-[color:var(--color-text-muted)]">+3% vs may</span>
          </div>
          <div class="flex items-center gap-3 text-xs">
            <span class="w-24 text-[color:var(--color-text-secondary)]">Moda</span>
            <div class="flex-1 h-2 rounded-full bg-[color:var(--color-surface-card)] overflow-hidden">
              <span class="block h-full rounded-full bg-[color:var(--color-semantic-warning)]" style="width: 80%" />
            </div>
            <span class="font-mono text-[10px] text-[color:var(--color-text-muted)]">+18% vs may ⚠️</span>
          </div>
        </div>
      </BaseCard>
    </section>
  </div>
</template>

<style scoped>
.line-clamp-1 {
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>

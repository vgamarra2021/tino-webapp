<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/useUserStore'
import { useAlertsStore } from '@/stores/useAlertsStore'
import Avatar from '@/components/ui/Avatar.vue'
import BaseCard from '@/components/ui/BaseCard.vue'
import BaseChip from '@/components/ui/BaseChip.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import PriceTag from '@/components/ui/PriceTag.vue'
import StoreIcon from '@/components/ui/StoreIcon.vue'
import SemaphoreBadge from '@/components/ui/SemaphoreBadge.vue'
import SuggestionCard from '@/components/ui/SuggestionCard.vue'
import CampaignCard from '@/components/ui/CampaignCard.vue'

const router = useRouter()
const user = useUserStore()
const alerts = useAlertsStore()

const smartRatio = computed(() => {
  const total = user.purchases.length
  if (total === 0) return 100
  return Math.round((user.smartPurchases / total) * 100)
})

const monthlyData = computed(() => [
  { label: 'Ene', saved: 145 },
  { label: 'Feb', saved: 198 },
  { label: 'Mar', saved: 234 },
  { label: 'Abr', saved: 187 },
  { label: 'May', saved: 297 },
  { label: 'Jun', saved: user.monthSaved },
])
const maxMonth = computed(() => Math.max(...monthlyData.value.map((d) => d.saved)))
</script>

<template>
  <div class="flex-1 min-h-0 overflow-y-auto pb-6">
    <!-- HERO -->
    <section class="px-5 pt-4">
      <div class="flex items-end justify-between mb-1">
        <h2 class="font-display text-2xl font-semibold text-[color:var(--color-tino-800)]">Tu ahorro</h2>
        <BaseChip tone="tino" size="sm">
          <span class="size-1.5 rounded-full bg-[color:var(--color-tino-500)] animate-pulse" />
          Tiempo real
        </BaseChip>
      </div>
      <p class="text-sm text-[color:var(--color-text-secondary)]">Esto es lo que Tino te ha ayudado a no pagar de más.</p>
    </section>

    <!-- Big number -->
    <section class="px-5 mt-4">
      <BaseCard variant="card" padding="lg" class="relative overflow-hidden tino-grain">
        <div class="absolute -top-12 -right-12 size-40 rounded-full bg-[color:var(--color-sole-200)] opacity-50 blur-2xl" />
        <div class="relative">
          <p class="text-[11px] uppercase tracking-wider font-bold text-[color:var(--color-sole-600)]">
            Total acumulado
          </p>
          <PriceTag :amount="user.persona.totalSaved" size="hero" />
          <p class="text-sm text-[color:var(--color-text-secondary)] mt-1">
            desde marzo 2026 · {{ user.persona.decisionsHelped }} decisiones de compra
          </p>
        </div>
      </BaseCard>
    </section>

    <!-- Monthly chart -->
    <section class="px-5 mt-5">
      <BaseCard padding="md">
        <header class="flex items-baseline justify-between mb-4">
          <div>
            <h3 class="font-display text-base font-semibold text-[color:var(--color-text-primary)]">Tu mes a mes</h3>
            <p class="text-xs text-[color:var(--color-text-secondary)]">Cuánto ahorraste cada mes con Tino</p>
          </div>
          <PriceTag :amount="user.monthSaved" size="lg" />
        </header>
        <div class="flex items-end gap-2 h-32">
          <div
            v-for="(d, i) in monthlyData"
            :key="d.label"
            class="flex-1 flex flex-col items-center justify-end gap-1.5 min-w-0"
          >
            <span class="text-[10px] font-mono font-semibold text-[color:var(--color-text-secondary)]">{{ d.saved.toFixed(0) }}</span>
            <div
              :class="['w-full rounded-t-lg transition-all', i === monthlyData.length - 1 ? 'bg-gradient-to-t from-sole-500 to-sole-300' : 'bg-[color:var(--color-tino-200)]']"
              :style="{ height: `${(d.saved / maxMonth) * 80 + 8}px` }"
            />
            <span class="text-[10px] uppercase tracking-wider text-[color:var(--color-text-muted)] font-semibold">{{ d.label }}</span>
          </div>
        </div>
      </BaseCard>
    </section>

    <!-- Stats grid -->
    <section class="px-5 mt-5">
      <div class="grid grid-cols-2 gap-2.5">
        <BaseCard padding="md">
          <p class="text-[11px] uppercase tracking-wider font-bold text-[color:var(--color-text-muted)]">Decisiones inteligentes</p>
          <PriceTag :amount="user.smartPurchases" :size="'lg'" :emphasize="true" />
          <p class="text-[10px] text-[color:var(--color-text-muted)] mt-1">de {{ user.purchases.length }} compras · {{ smartRatio }}%</p>
          <div class="mt-2 h-1 rounded-full bg-[color:var(--color-surface-sunk)] overflow-hidden">
            <span class="block h-full rounded-full bg-[color:var(--color-tino-500)]" :style="{ width: `${smartRatio}%` }" />
          </div>
        </BaseCard>
        <BaseCard padding="md">
          <p class="text-[11px] uppercase tracking-wider font-bold text-[color:var(--color-text-muted)]">Ofertas verificadas</p>
          <PriceTag :amount="user.persona.offersVerified" :size="'lg'" :emphasize="true" />
          <p class="text-[10px] text-[color:var(--color-text-muted)] mt-1">Tino revisó cada una contra histórico de 60d</p>
        </BaseCard>
      </div>
    </section>

    <!-- Smart decisions list -->
    <section class="px-5 mt-6">
      <header class="flex items-center justify-between mb-3">
        <h3 class="font-display text-base font-semibold text-[color:var(--color-text-primary)]">Tus últimas decisiones</h3>
        <button
          type="button"
          class="text-xs font-semibold text-[color:var(--color-tino-700)] hover:underline"
          @click="router.push({ name: 'post-purchase' })"
        >¿Pagué bien?</button>
      </header>
      <div class="flex flex-col gap-2.5">
        <div
          v-for="p in user.purchases.slice(0, 5)"
          :key="p.id"
          class="bg-[color:var(--color-surface-card)] border border-[color:var(--color-border-soft)] rounded-2xl p-3 flex items-center gap-3"
        >
          <StoreIcon :store-id="p.storeId" size="md" />
          <div class="flex-1 min-w-0">
            <p class="font-semibold text-sm text-[color:var(--color-text-primary)] truncate">{{ p.productName }}</p>
            <p class="text-[10px] text-[color:var(--color-text-muted)]">
              {{ p.storeName }} · {{ new Date(p.date).toLocaleDateString('es-PE', { day: '2-digit', month: 'short' }) }}
            </p>
            <div v-if="p.badge" class="mt-1">
              <BaseChip :tone="p.verdict === 'smart' ? 'positive' : p.verdict === 'impulse' ? 'negative' : 'neutral'" size="sm">
                {{ p.badge }}
              </BaseChip>
            </div>
          </div>
          <div class="text-right">
            <PriceTag :amount="p.total" size="md" />
            <p v-if="p.savedVsMarket > 0" class="text-[10px] font-semibold text-[color:var(--color-semantic-positive)] mt-0.5">
              +S/{{ p.savedVsMarket.toFixed(2) }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Goals -->
    <section class="px-5 mt-6">
      <header class="flex items-center justify-between mb-3">
        <h3 class="font-display text-base font-semibold text-[color:var(--color-text-primary)]">Tus metas</h3>
        <BaseChip tone="neutral" size="sm">3 activas</BaseChip>
      </header>
      <div class="flex flex-col gap-2.5">
        <BaseCard v-for="g in user.persona.goals" :key="g.id" padding="md">
          <div class="flex items-center gap-3">
            <span class="size-12 rounded-2xl bg-[color:var(--color-tino-100)] grid place-items-center text-2xl">{{ g.emoji }}</span>
            <div class="flex-1 min-w-0">
              <p class="font-semibold text-sm text-[color:var(--color-text-primary)]">{{ g.label }}</p>
              <p class="text-[10px] text-[color:var(--color-text-muted)]">S/{{ g.saved }} de S/{{ g.amount }}</p>
              <div class="mt-1.5 h-1.5 rounded-full bg-[color:var(--color-surface-sunk)] overflow-hidden">
                <span class="block h-full rounded-full bg-gradient-to-r from-tino-400 to-tino-600" :style="{ width: `${(g.saved / g.amount) * 100}%` }" />
              </div>
            </div>
            <div class="text-right">
              <p class="font-mono text-base font-semibold text-[color:var(--color-text-primary)]">{{ Math.round((g.saved / g.amount) * 100) }}%</p>
            </div>
          </div>
        </BaseCard>
      </div>
    </section>

    <!-- AI tips -->
    <section v-if="alerts.suggestions.length" class="px-5 mt-6">
      <header class="flex items-center justify-between mb-3">
        <h3 class="font-display text-base font-semibold text-[color:var(--color-text-primary)]">Más oportunidades Tino</h3>
      </header>
      <div class="flex flex-col gap-2.5">
        <SuggestionCard
          v-for="s in alerts.suggestions.slice(0, 2)"
          :key="s.id"
          :suggestion="s"
        />
      </div>
    </section>

    <!-- CTA -->
    <section class="px-5 mt-6">
      <BaseCard variant="sunk" padding="md" class="text-center">
        <p class="font-display text-lg font-semibold text-[color:var(--color-tino-800)]">Sigue así, Carla</p>
        <p class="text-xs text-[color:var(--color-text-secondary)] mt-1">Cada compra inteligente te acerca a Tino Pro. Solo faltan S/{{ user.persona.nextLevelSavings }}.</p>
        <BaseButton variant="primary" size="md" class="mt-3 mx-auto" @click="router.push('/buscar')">
          Comparar un producto
        </BaseButton>
      </BaseCard>
    </section>
  </div>
</template>

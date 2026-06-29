<script setup lang="ts">
import { computed, ref } from 'vue'
import { useUserStore } from '@/stores/useUserStore'
import BaseCard from '@/components/ui/BaseCard.vue'
import BaseChip from '@/components/ui/BaseChip.vue'
import StoreIcon from '@/components/ui/StoreIcon.vue'
import PriceTag from '@/components/ui/PriceTag.vue'

const user = useUserStore()
const verdict = ref<'pending' | 'fair' | 'overpaid'>('pending')

const purchase = user.purchases[0] // Most recent

const stats = computed(() => {
  if (!purchase) return null
  const product = user.purchases[0]
  return {
    paid: purchase.price,
    avg: purchase.price + purchase.savedVsMarket, // reconstruction
    saved: purchase.savedVsMarket,
    daysAgo: Math.round((new Date('2026-06-28').getTime() - new Date(purchase.date).getTime()) / 86_400_000),
  }
})

function check() {
  verdict.value = 'fair'
}
</script>

<template>
  <div class="flex-1 min-h-0 overflow-y-auto pb-6">
    <section class="px-5 pt-4">
      <h2 class="font-display text-2xl font-semibold text-[color:var(--color-tino-800)]">¿Pagué bien?</h2>
      <p class="text-sm text-[color:var(--color-text-secondary)] mt-1">Tino revisa tu compra contra el histórico de 60 días.</p>
    </section>

    <section v-if="purchase && stats" class="px-5 mt-5">
      <BaseCard padding="md">
        <div class="flex items-start gap-3">
          <StoreIcon :store-id="purchase.storeId" size="lg" />
          <div class="flex-1 min-w-0">
            <h3 class="font-semibold text-sm text-[color:var(--color-text-primary)] leading-tight">{{ purchase.productName }}</h3>
            <p class="text-[10px] text-[color:var(--color-text-muted)] mt-0.5">
              {{ purchase.storeName }} · hace {{ stats.daysAgo }}d · {{ purchase.qty }} {{ purchase.unit }}
            </p>
            <PriceTag :amount="purchase.total" size="lg" class="mt-2" />
          </div>
        </div>

        <button
          v-if="verdict === 'pending'"
          type="button"
          class="mt-4 w-full h-12 rounded-2xl bg-[color:var(--color-tino-700)] text-white font-semibold text-sm hover:bg-[color:var(--color-tino-800)] transition flex items-center justify-center gap-2"
          @click="check"
        >
          <span class="size-1.5 rounded-full bg-white animate-pulse" />
          Consultar a Tino
        </button>

        <Transition name="tino-step">
          <div v-if="verdict === 'fair'" class="mt-4 space-y-3">
            <BaseCard variant="sunk" padding="md" class="border-2 border-[color:var(--color-semantic-positive)]/30">
              <div class="flex items-start gap-3">
                <span class="text-3xl">🎉</span>
                <div>
                  <p class="text-sm font-semibold text-[color:var(--color-semantic-positive)]">¡Compraste bien!</p>
                  <p class="text-[12px] text-[color:var(--color-text-primary)] mt-1 leading-relaxed">
                    Pagaste <strong>S/{{ stats.paid.toFixed(2) }}</strong>, cuando el precio promedio de los últimos 60 días era <strong>S/{{ stats.avg.toFixed(2) }}</strong>.
                  </p>
                  <p class="text-[12px] text-[color:var(--color-sole-700)] font-semibold mt-1.5">
                    Ahorraste S/{{ stats.saved.toFixed(2) }} vs el promedio · {{ Math.round((stats.saved / stats.avg) * 100) }}% menos
                  </p>
                </div>
              </div>
            </BaseCard>

            <BaseCard variant="sunk" padding="md">
              <p class="text-xs font-semibold text-[color:var(--color-text-primary)]">Tino también verificó</p>
              <ul class="mt-2 space-y-1.5 text-xs text-[color:var(--color-text-secondary)]">
                <li class="flex items-start gap-2"><span class="text-[color:var(--color-semantic-positive)]">✓</span>La oferta NO era inflada</li>
                <li class="flex items-start gap-2"><span class="text-[color:var(--color-semantic-positive)]">✓</span>Era el mejor precio entre 4 tiendas</li>
                <li class="flex items-start gap-2"><span class="text-[color:var(--color-semantic-positive)]">✓</span>El stock era estable</li>
                <li class="flex items-start gap-2"><span class="text-[color:var(--color-semantic-positive)]">✓</span>No estaba en campaña próxima</li>
              </ul>
            </BaseCard>
          </div>
        </Transition>
      </BaseCard>
    </section>

    <!-- History -->
    <section class="px-5 mt-6">
      <h3 class="font-display text-base font-semibold text-[color:var(--color-text-primary)] mb-3">Otras compras recientes</h3>
      <div class="flex flex-col gap-2.5">
        <BaseCard
          v-for="p in user.purchases.slice(1, 5)"
          :key="p.id"
          padding="md"
          class="flex items-center gap-3"
        >
          <StoreIcon :store-id="p.storeId" size="md" />
          <div class="flex-1 min-w-0">
            <p class="font-semibold text-sm text-[color:var(--color-text-primary)] truncate">{{ p.productName }}</p>
            <p class="text-[10px] text-[color:var(--color-text-muted)]">
              {{ new Date(p.date).toLocaleDateString('es-PE', { day: '2-digit', month: 'short' }) }}
            </p>
          </div>
          <div class="text-right">
            <PriceTag :amount="p.total" size="sm" />
            <BaseChip :tone="p.verdict === 'smart' ? 'positive' : p.verdict === 'impulse' ? 'negative' : 'neutral'" size="sm" class="mt-1">
              {{ p.verdict === 'smart' ? '✓' : p.verdict === 'impulse' ? '⚠️' : '○' }}
              {{ p.verdict === 'smart' ? 'Bien' : p.verdict === 'impulse' ? 'Impulso' : 'Regular' }}
            </BaseChip>
          </div>
        </BaseCard>
      </div>
    </section>
  </div>
</template>

<style scoped>
.tino-step-enter-active, .tino-step-leave-active { transition: opacity 300ms var(--ease-tino), transform 320ms var(--ease-tino); }
.tino-step-enter-from { opacity: 0; transform: translateY(8px); }
</style>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '@/stores/useCartStore'
import { useProductsStore } from '@/stores/useProductsStore'
import { useAlertsStore } from '@/stores/useAlertsStore'
import BaseCard from '@/components/ui/BaseCard.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import BaseChip from '@/components/ui/BaseChip.vue'
import ProductTile from '@/components/ui/ProductTile.vue'
import PriceTag from '@/components/ui/PriceTag.vue'
import StoreIcon from '@/components/ui/StoreIcon.vue'
import SemaphoreBadge from '@/components/ui/SemaphoreBadge.vue'

const cart = useCartStore()
const products = useProductsStore()
const alerts = useAlertsStore()
const router = useRouter()

const listItems = computed(() => cart.items.map((i) => ({
  ...i,
  product: products.getById(i.productId)!,
})).filter((i) => i.product))

const totalEst = computed(() =>
  listItems.value.reduce((sum, i) => sum + i.product.bestPrice * i.qty, 0),
)

const canBeSmarter = computed(() =>
  listItems.value.filter((i) => i.product.semantic === 'esperar' || i.product.semantic === 'dudar'),
)

const estimatedSavings = computed(() => canBeSmarter.value.reduce((sum, i) => {
  const stats = i.product.history
  if (stats.length < 14) return sum
  const recent = stats.slice(-14).reduce((a, b) => a + b.price, 0) / 14
  return sum + Math.max(0, recent - i.product.bestPrice) * 0.3
}, 0))
</script>

<template>
  <div class="flex-1 min-h-0 overflow-y-auto pb-6">
    <section class="px-5 pt-4">
      <div class="flex items-baseline justify-between">
        <h2 class="font-display text-2xl font-semibold text-[color:var(--color-tino-800)]">Tu lista</h2>
        <BaseChip tone="tino" size="sm">
          <span class="size-1.5 rounded-full bg-[color:var(--color-tino-500)] animate-pulse" />
          {{ listItems.length }} productos
        </BaseChip>
      </div>
      <p class="text-sm text-[color:var(--color-text-secondary)] mt-1">Productos que sigues y compras recurrentes.</p>
    </section>

    <!-- Smart tip -->
    <section v-if="canBeSmarter.length" class="px-5 mt-4">
      <BaseCard variant="sunk" padding="md" class="border border-[color:var(--color-sole-300)]/40">
        <div class="flex items-start gap-3">
          <span class="size-10 rounded-2xl bg-[color:var(--color-sole-200)] grid place-items-center text-xl">⏳</span>
          <div class="flex-1 min-w-0">
            <p class="text-sm font-semibold text-[color:var(--color-sole-700)]">Tino sugiere esperar</p>
            <p class="text-xs text-[color:var(--color-text-secondary)] mt-0.5 leading-relaxed">
              {{ canBeSmarter.length }} productos de tu lista están en mal momento. Esperando podrías ahorrar
              <strong class="text-[color:var(--color-sole-700)]">S/{{ estimatedSavings.toFixed(2) }}</strong>.
            </p>
          </div>
        </div>
      </BaseCard>
    </section>

    <!-- List items -->
    <section class="px-5 mt-5">
      <div class="flex flex-col gap-2.5">
        <BaseCard v-for="i in listItems" :key="i.productId" padding="md">
          <div class="flex items-start gap-3">
            <ProductTile :product="i.product" size="md" />
            <div class="flex-1 min-w-0">
              <div class="flex items-start justify-between gap-2">
                <h4 class="font-semibold text-sm text-[color:var(--color-text-primary)] leading-tight line-clamp-2">
                  {{ i.product.name }}
                </h4>
                <button
                  type="button"
                  class="size-7 grid place-items-center text-[color:var(--color-text-muted)] hover:text-[color:var(--color-semantic-negative)] rounded-full hover:bg-[color:var(--color-semantic-negative-soft)] transition flex-shrink-0"
                  aria-label="Quitar de la lista"
                  @click="cart.removeItem(i.productId)"
                >
                  <svg viewBox="0 0 24 24" class="size-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
                </button>
              </div>
              <p class="text-[10px] text-[color:var(--color-text-muted)] mt-0.5">{{ i.product.brand }} · {{ i.product.unit }}</p>
              <div class="mt-2 flex items-center justify-between gap-2">
                <SemaphoreBadge :state="i.product.semantic" :confidence="i.product.semanticConfidence" compact />
                <PriceTag :amount="i.product.bestPrice" size="md" />
              </div>
            </div>
          </div>
          <div class="mt-3 flex items-center justify-between gap-2">
            <div class="flex items-center gap-1.5">
              <button
                type="button"
                class="size-7 rounded-full bg-[color:var(--color-surface-sunk)] grid place-items-center text-[color:var(--color-text-primary)] hover:bg-[color:var(--color-border-soft)] transition"
                aria-label="Restar unidad"
                @click="cart.updateQty(i.productId, i.qty - 1)"
              >−</button>
              <span class="w-7 text-center text-sm font-mono font-semibold">{{ i.qty }}</span>
              <button
                type="button"
                class="size-7 rounded-full bg-[color:var(--color-surface-sunk)] grid place-items-center text-[color:var(--color-text-primary)] hover:bg-[color:var(--color-border-soft)] transition"
                aria-label="Sumar unidad"
                @click="cart.updateQty(i.productId, i.qty + 1)"
              >+</button>
            </div>
            <BaseButton variant="soft" size="sm" @click="router.push(`/producto/${i.product.slug}`)">
              Ver mejor precio
            </BaseButton>
          </div>
        </BaseCard>
      </div>
    </section>

    <!-- Total summary -->
    <section v-if="listItems.length" class="px-5 mt-6">
      <BaseCard variant="card" padding="lg" class="sticky bottom-2">
        <div class="flex items-center justify-between mb-2">
          <span class="text-sm text-[color:var(--color-text-secondary)]">Total estimado</span>
          <PriceTag :amount="totalEst" size="xl" />
        </div>
        <p class="text-[11px] text-[color:var(--color-text-muted)] mb-3">Precios al {{ new Date().toLocaleDateString('es-PE', { day: '2-digit', month: 'long' }) }} · sin envío</p>
        <BaseButton variant="primary" size="md" full-width @click="router.push({ name: 'cart' })">
          Confirmar compra en una sola tienda
        </BaseButton>
        <p class="text-[10px] text-center text-[color:var(--color-text-muted)] mt-2">
          Tino elegirá la tienda con mejor precio total · S/{{ estimatedSavings.toFixed(2) }} extra si esperas
        </p>
      </BaseCard>
    </section>
  </div>
</template>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>

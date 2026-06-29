<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useProductsStore } from '@/stores/useProductsStore'
import { useCartStore } from '@/stores/useCartStore'
import { useUserStore } from '@/stores/useUserStore'
import { STORE_MAP } from '@/data/stores'
import { CATEGORY_MAP } from '@/data/categories'
import ProductTile from '@/components/ui/ProductTile.vue'
import SemaphoreBadge from '@/components/ui/SemaphoreBadge.vue'
import PriceTag from '@/components/ui/PriceTag.vue'
import Sparkline from '@/components/ui/Sparkline.vue'
import StoreIcon from '@/components/ui/StoreIcon.vue'
import BaseCard from '@/components/ui/BaseCard.vue'
import BaseChip from '@/components/ui/BaseChip.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import TrustSeal from '@/components/ui/TrustSeal.vue'
import Sheet from '@/components/ui/Sheet.vue'

const route = useRoute()
const router = useRouter()
const products = useProductsStore()
const cart = useCartStore()
const user = useUserStore()

const product = computed(() => products.getBySlug(route.params.slug as string))

const showAllOffers = ref(false)
const showShare = ref(false)
const showConfetti = ref(false)

if (!product.value) {
  router.replace({ name: 'home' })
}

const sortedOffers = computed(() => {
  if (!product.value) return []
  return [...product.value.offers].sort(
    (a, b) => a.price + a.shipping - (b.price + b.shipping),
  )
})

const bestOffer = computed(() => sortedOffers.value[0])

const visibleOffers = computed(() =>
  showAllOffers.value ? sortedOffers.value : sortedOffers.value.slice(0, 3),
)

const priceStats = computed(() => {
  if (!product.value) return null
  const prices = product.value.history.map((h) => h.price)
  return {
    min: Math.min(...prices),
    max: Math.max(...prices),
    avg: prices.reduce((a, b) => a + b, 0) / prices.length,
  }
})

const isFollowed = computed(() =>
  product.value ? products.followedIds.has(product.value.id) : false,
)

function toggleFollow() {
  if (product.value) products.toggleFollow(product.value.id)
}

function buyAt(offer: typeof sortedOffers.value[number]) {
  if (!product.value) return
  const saved = priceStats.value ? priceStats.value.avg - offer.price : 0
  cart.setLastPurchase({ product: product.value, storeId: offer.storeId, saved })
  cart.addItem({ productId: product.value.id, qty: 1, unit: product.value.unit })
  user.addBudgetSpent(
    'b-' + product.value.category,
    offer.price + offer.shipping,
  )
  cart.setLastPurchase({ product: product.value, storeId: offer.storeId, saved: Math.max(0, saved) })
  showConfetti.value = true
  setTimeout(() => (showConfetti.value = false), 1800)
}

function trustMessage() {
  if (!product.value) return ''
  switch (product.value.semantic) {
    case 'comprar':
      return 'Tino recomienda comprar ahora: el precio está en el cuartil más bajo de los últimos 60 días.'
    case 'esperar':
      return 'Tino recomienda esperar: históricamente este producto baja en los próximos días o en una campaña.'
    case 'dudar':
      return 'Tino detecta señales mixtas. Revisa las tiendas con etiqueta ⚠️ con cuidado.'
    case 'campana':
      return 'Tino detectó una campaña próxima con descuento estimado. Activa la alerta para no perdértelo.'
  }
}
</script>

<template>
  <div v-if="product" class="flex-1 min-h-0 flex flex-col">
    <!-- Hero -->
    <section class="relative px-5 pt-3 pb-4">
      <div class="flex items-start gap-3">
        <ProductTile :product="product" size="xl" rounded="rounded-3xl" />
        <div class="flex-1 min-w-0">
          <BaseChip tone="neutral" size="sm">
            {{ CATEGORY_MAP[product.category].emoji }} {{ CATEGORY_MAP[product.category].label }}
          </BaseChip>
          <h1 class="font-display text-2xl font-semibold text-[color:var(--color-text-primary)] leading-tight mt-1.5 text-balance">
            {{ product.name }}
          </h1>
          <p class="text-sm text-[color:var(--color-text-secondary)] mt-0.5">
            {{ product.brand }} · {{ product.unit }}
          </p>
        </div>
      </div>
      <p class="text-sm text-[color:var(--color-text-secondary)] mt-3 leading-relaxed text-pretty">
        {{ product.description }}
      </p>
    </section>

    <!-- AI Recommendation card -->
    <section class="px-5">
      <BaseCard variant="card" padding="lg" class="relative overflow-hidden">
        <div class="absolute -top-12 -right-12 size-32 rounded-full bg-[color:var(--color-tino-100)] opacity-50 blur-2xl" />
        <div class="relative">
          <div class="flex items-center justify-between gap-2 mb-3">
            <div class="flex items-center gap-2">
              <span class="size-7 rounded-full bg-[color:var(--color-tino-700)] text-white grid place-items-center">
                <svg viewBox="0 0 24 24" class="size-3.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
                  <path d="m12 2 2 6h6l-5 4 2 7-5-4-5 4 2-7-5-4h6z"/>
                </svg>
              </span>
              <span class="text-[11px] font-bold uppercase tracking-[0.18em] text-[color:var(--color-tino-700)]">
                Recomendación Tino
              </span>
            </div>
            <SemaphoreBadge :state="product.semantic" :confidence="product.semanticConfidence" />
          </div>

          <p class="text-sm text-[color:var(--color-text-primary)] leading-relaxed text-pretty">
            {{ product.semanticReason || trustMessage() }}
          </p>

          <div v-if="product.inflationFlag" class="mt-3 p-3 rounded-2xl bg-[color:var(--color-semantic-negative-soft)] border border-[color:var(--color-semantic-negative)]/20">
            <p class="text-xs font-semibold text-[color:var(--color-semantic-negative)] flex items-center gap-1.5">
              <svg viewBox="0 0 24 24" class="size-4" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
                <path d="M10.3 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><path d="M12 9v4M12 17h.01"/>
              </svg>
              Tino detectó una posible oferta inflada
            </p>
            <p class="text-xs text-[color:var(--color-semantic-negative)]/90 mt-1 leading-relaxed">
              Una tienda subió el precio base antes de aplicar el descuento. El precio "rebajado" sigue siendo más caro que el natural en otras tiendas.
            </p>
          </div>
        </div>
      </BaseCard>
    </section>

    <!-- Price history + best price -->
    <section class="px-5 mt-4">
      <BaseCard padding="md">
        <div class="flex items-baseline justify-between">
          <div>
            <p class="text-[11px] uppercase tracking-wider font-bold text-[color:var(--color-text-muted)]">
              Mejor precio hoy
            </p>
            <PriceTag :amount="bestOffer.price" :original="product.inflationFlag ? bestOffer.originalPrice : undefined" size="xl" />
            <p class="text-xs text-[color:var(--color-text-muted)] mt-0.5">
              en {{ STORE_MAP[bestOffer.storeId]?.name }} +S/{{ bestOffer.shipping.toFixed(2) }} envío
            </p>
          </div>
          <Sparkline :points="product.history" :width="120" :height="48" :show-dots="true" />
        </div>
        <div class="mt-3 grid grid-cols-3 gap-2 pt-3 border-t border-[color:var(--color-border-soft)]">
          <div>
            <p class="text-[10px] uppercase tracking-wider font-bold text-[color:var(--color-text-muted)]">Mín. 60d</p>
            <p class="font-mono text-sm font-semibold text-[color:var(--color-semantic-positive)] mt-0.5">S/{{ priceStats?.min.toFixed(2) }}</p>
          </div>
          <div>
            <p class="text-[10px] uppercase tracking-wider font-bold text-[color:var(--color-text-muted)]">Promedio</p>
            <p class="font-mono text-sm font-semibold text-[color:var(--color-text-primary)] mt-0.5">S/{{ priceStats?.avg.toFixed(2) }}</p>
          </div>
          <div>
            <p class="text-[10px] uppercase tracking-wider font-bold text-[color:var(--color-text-muted)]">Máx. 60d</p>
            <p class="font-mono text-sm font-semibold text-[color:var(--color-semantic-negative)] mt-0.5">S/{{ priceStats?.max.toFixed(2) }}</p>
          </div>
        </div>
      </BaseCard>
    </section>

    <!-- Offers list -->
    <section class="px-5 mt-4">
      <header class="flex items-center justify-between mb-2.5">
        <h3 class="font-display text-base font-semibold text-[color:var(--color-text-primary)]">
          {{ sortedOffers.length }} tiendas lo venden
        </h3>
        <button
          v-if="sortedOffers.length > 3"
          type="button"
          class="text-xs font-semibold text-[color:var(--color-tino-700)] hover:underline"
          @click="showAllOffers = !showAllOffers"
        >
          {{ showAllOffers ? 'Ver menos' : 'Ver todas' }}
        </button>
      </header>
      <div class="flex flex-col gap-2">
        <div
          v-for="(offer, idx) in visibleOffers"
          :key="offer.storeId"
          class="bg-[color:var(--color-surface-card)] border border-[color:var(--color-border-soft)] rounded-2xl p-3 flex flex-col gap-2 transition"
          :class="[
            idx === 0 ? 'ring-2 ring-[color:var(--color-tino-500)]/30 border-[color:var(--color-tino-300)]' : '',
            offer.isInflated ? 'bg-[color:var(--color-semantic-warning-soft)]/40' : '',
          ]"
        >
          <div class="flex items-center gap-3">
            <StoreIcon :store-id="offer.storeId" size="md" />
            <div class="flex-1 min-w-0">
              <div class="flex items-center gap-1.5">
                <p class="font-semibold text-sm text-[color:var(--color-text-primary)] truncate">
                  {{ STORE_MAP[offer.storeId]?.name }}
                </p>
                <span v-if="idx === 0" class="tino-chip !text-[10px] !h-5 !px-1.5 bg-[color:var(--color-sole-100)] !text-[color:var(--color-sole-700)] !border-transparent">
                  ✨ Mejor
                </span>
                <span v-if="offer.isInflated" class="tino-chip !text-[10px] !h-5 !px-1.5 bg-[color:var(--color-semantic-negative-soft)] !text-[color:var(--color-semantic-negative)] !border-transparent">
                  ⚠️ Inflada
                </span>
              </div>
              <p class="text-[10px] text-[color:var(--color-text-muted)] mt-0.5">
                {{ offer.deliveryDays === 0 ? 'Hoy' : `+${offer.deliveryDays}d` }}
                ·
                <span v-if="offer.stock === 'low'" class="text-[color:var(--color-semantic-warning)] font-semibold">Últimas unidades</span>
                <span v-else-if="offer.stock === 'out'" class="text-[color:var(--color-semantic-negative)] font-semibold">Sin stock</span>
                <span v-else>Stock disponible</span>
                ·
                <span v-if="STORE_MAP[offer.storeId]?.acceptsYape">Yape</span>
                <span v-if="STORE_MAP[offer.storeId]?.acceptsCuotas && offer.cuotas">· {{ offer.cuotas.count }}x S/{{ offer.cuotas.amount }}</span>
              </p>
            </div>
            <div class="text-right flex-shrink-0">
              <PriceTag :amount="offer.price" :original="offer.isInflated ? offer.originalPrice : undefined" size="md" />
              <p class="text-[10px] text-[color:var(--color-text-muted)] mt-0.5">
                +S/{{ offer.shipping.toFixed(2) }} envío
              </p>
            </div>
          </div>

          <div class="flex items-center gap-2">
            <BaseButton
              v-if="offer.stock !== 'out'"
              variant="primary"
              size="sm"
              full-width
              @click="buyAt(offer)"
            >
              <template #leading>
                <svg viewBox="0 0 24 24" class="size-4" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </template>
              Comprar en {{ STORE_MAP[offer.storeId]?.shortName }}
            </BaseButton>
            <BaseButton
              v-else
              variant="soft"
              size="sm"
              full-width
              disabled
            >Sin stock</BaseButton>
            <BaseButton
              variant="ghost"
              size="sm"
              icon-only
              :aria-label="isFollowed ? 'Dejar de seguir' : 'Seguir precio'"
              @click="toggleFollow"
            >
              <svg viewBox="0 0 24 24" class="size-4" :fill="isFollowed ? 'currentColor' : 'none'" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
              </svg>
            </BaseButton>
          </div>
        </div>
      </div>
    </section>

    <!-- Trust footer -->
    <section class="px-5 mt-5 mb-2">
      <BaseCard variant="sunk" padding="md" class="flex items-start gap-3">
        <span class="size-9 rounded-xl bg-[color:var(--color-tino-200)] grid place-items-center text-[color:var(--color-tino-700)]">
          <svg viewBox="0 0 24 24" class="size-4" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 0 1 5 0c0 1.5-2.5 2-2.5 4"/><path d="M12 17h.01"/>
          </svg>
        </span>
        <div class="flex-1 min-w-0">
          <p class="text-xs font-semibold text-[color:var(--color-text-primary)]">¿Por qué Tino te recomienda esto?</p>
          <p class="text-[11px] text-[color:var(--color-text-secondary)] mt-1 leading-relaxed">
            Tino analiza 60 días de precios en {{ sortedOffers.length }} tiendas, detecta ofertas infladas, y pondera tu presupuesto. <strong>No recibe comisión de las tiendas por ordenarte los resultados</strong>.
          </p>
        </div>
      </BaseCard>
    </section>

    <!-- Last purchase mini-sheet -->
    <Sheet v-model:open="showConfetti" title="¡Buena compra!">
      <div v-if="cart.lastPurchase && product" class="p-5 text-center">
        <div class="size-20 mx-auto rounded-3xl bg-[color:var(--color-semantic-positive-soft)] grid place-items-center text-4xl mb-4 animate-[tino-bounce-in_0.6s_var(--ease-tino)]">
          ✓
        </div>
        <h3 class="font-display text-2xl font-semibold text-[color:var(--color-text-primary)]">
          ¡{{ cart.lastPurchase.saved > 0 ? 'Ahorraste' : 'Decisión registrada' }}!
        </h3>
        <p v-if="cart.lastPurchase.saved > 0" class="font-display text-4xl font-semibold text-[color:var(--color-sole-600)] mt-1">
          S/{{ cart.lastPurchase.saved.toFixed(2) }}
        </p>
        <p class="text-sm text-[color:var(--color-text-secondary)] mt-2">
          vs precio promedio de los últimos 60 días en otras tiendas.
        </p>
        <p class="text-xs text-[color:var(--color-text-muted)] mt-3">
          Tino te redirigió a {{ STORE_MAP[cart.lastPurchase.storeId]?.name }} para que concretes la compra de forma segura.
        </p>
        <div class="mt-5 flex flex-col gap-2">
          <BaseButton variant="primary" size="md" full-width @click="showConfetti = false; router.push('/ahorro')">
            Ver mi ahorro
          </BaseButton>
          <BaseButton variant="ghost" size="md" full-width @click="showConfetti = false">
            Seguir comprando
          </BaseButton>
        </div>
      </div>
    </Sheet>
  </div>
</template>

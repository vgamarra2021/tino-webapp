<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '@/stores/useCartStore'
import { useProductsStore } from '@/stores/useProductsStore'
import { useUserStore } from '@/stores/useUserStore'
import { STORE_MAP } from '@/data/stores'
import BaseCard from '@/components/ui/BaseCard.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import BaseChip from '@/components/ui/BaseChip.vue'
import ProductTile from '@/components/ui/ProductTile.vue'
import StoreIcon from '@/components/ui/StoreIcon.vue'
import PriceTag from '@/components/ui/PriceTag.vue'

const cart = useCartStore()
const products = useProductsStore()
const user = useUserStore()
const router = useRouter()

const list = computed(() => cart.items.map((i) => ({
  ...i,
  product: products.getById(i.productId)!,
})).filter((i) => i.product))

// Find best store to buy everything (one-stop)
const bestStorePlan = computed(() => {
  // For simplicity: collect cheapest offer per product, then group by store
  const items = list.value.map((i) => {
    const cheapest = i.product.offers.reduce((min, o) => o.price + o.shipping < min.price + min.shipping ? o : min, i.product.offers[0])
    return { ...i, cheapest }
  })

  // Group by store
  const byStore: Record<string, { storeId: string; items: typeof items; total: number }> = {}
  for (const it of items) {
    const sid = it.cheapest.storeId
    if (!byStore[sid]) byStore[sid] = { storeId: sid, items: [], total: 0 }
    byStore[sid].items.push(it)
    byStore[sid].total += it.cheapest.price * it.qty + it.cheapest.shipping
  }

  return Object.values(byStore)
    .filter((s) => s.items.length === list.value.length)
    .sort((a, b) => a.total - b.total)[0]
})

// Mixed plan: each product in its best store
const mixedPlan = computed(() => {
  return list.value.map((i) => {
    const cheapest = i.product.offers.reduce((min, o) => o.price + o.shipping < min.price + min.shipping ? o : min, i.product.offers[0])
    return { ...i, cheapest }
  })
})

const mixedTotal = computed(() =>
  mixedPlan.value.reduce((sum, i) => sum + i.cheapest.price * i.qty + i.cheapest.shipping, 0),
)

const oneStopTotal = computed(() => bestStorePlan.value?.total ?? mixedTotal.value)
</script>

<template>
  <div class="flex-1 min-h-0 overflow-y-auto pb-6">
    <section class="px-5 pt-4">
      <h2 class="font-display text-2xl font-semibold text-[color:var(--color-tino-800)]">Confirmar compra</h2>
      <p class="text-sm text-[color:var(--color-text-secondary)] mt-1">{{ list.length }} productos · Tino eligió las mejores tiendas.</p>
    </section>

    <!-- Mixed plan summary -->
    <section class="px-5 mt-5">
      <BaseCard variant="card" padding="md" class="bg-gradient-to-br from-sole-50 to-sole-100 border-2 border-[color:var(--color-sole-300)]">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-[11px] uppercase tracking-wider font-bold text-[color:var(--color-sole-700)]">Plan "mejor precio" (recomendado)</p>
            <PriceTag :amount="mixedTotal" size="hero" />
            <p class="text-xs text-[color:var(--color-text-secondary)] mt-1">
              Cada producto en su mejor tienda · {{ mixedPlan.length }} tiendas distintas
            </p>
          </div>
        </div>
        <div class="mt-3 pt-3 border-t border-[color:var(--color-sole-200)] flex items-center justify-between">
          <span class="text-xs text-[color:var(--color-sole-700)] font-semibold">Total estimado</span>
          <PriceTag :amount="mixedTotal" size="lg" />
        </div>
        <BaseButton variant="primary" size="md" full-width class="mt-3">
          Comprar en {{ mixedPlan.length }} tiendas
          <template #trailing>
            <svg viewBox="0 0 24 24" class="size-4" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </template>
        </BaseButton>
      </BaseCard>
    </section>

    <!-- One-stop plan -->
    <section v-if="bestStorePlan" class="px-5 mt-4">
      <BaseCard variant="sunk" padding="md">
        <div class="flex items-start gap-3">
          <StoreIcon :store-id="bestStorePlan.storeId" size="lg" />
          <div class="flex-1 min-w-0">
            <div class="flex items-center gap-2">
              <p class="font-semibold text-sm text-[color:var(--color-text-primary)]">{{ STORE_MAP[bestStorePlan.storeId]?.name }}</p>
              <BaseChip tone="tino" size="sm">En una sola tienda</BaseChip>
            </div>
            <p class="text-[10px] text-[color:var(--color-text-muted)] mt-0.5">{{ bestStorePlan.items.length }} productos · envío consolidado</p>
            <PriceTag :amount="bestStorePlan.total" size="md" :emphasize="false" class="mt-2" />
            <p class="text-[10px] text-[color:var(--color-text-muted)] mt-1" v-if="bestStorePlan.total > mixedTotal">
              <span class="text-[color:var(--color-semantic-warning)] font-semibold">+S/{{ (bestStorePlan.total - mixedTotal).toFixed(2) }}</span> vs plan "mejor precio"
            </p>
          </div>
          <BaseButton variant="outline" size="sm" @click="router.push('/buscar')">Ver</BaseButton>
        </div>
      </BaseCard>
    </section>

    <!-- Per-product breakdown -->
    <section class="px-5 mt-6">
      <h3 class="font-display text-base font-semibold text-[color:var(--color-text-primary)] mb-3">Detalle por producto</h3>
      <div class="flex flex-col gap-2.5">
        <BaseCard
          v-for="i in mixedPlan"
          :key="i.productId"
          padding="md"
        >
          <div class="flex items-center gap-3">
            <ProductTile :product="i.product" size="md" />
            <div class="flex-1 min-w-0">
              <h4 class="font-semibold text-sm text-[color:var(--color-text-primary)] truncate">{{ i.product.name }}</h4>
              <p class="text-[10px] text-[color:var(--color-text-muted)]">× {{ i.qty }} {{ i.unit }}</p>
            </div>
            <div class="text-right flex-shrink-0">
              <PriceTag :amount="i.cheapest.price" size="md" />
              <p class="text-[10px] text-[color:var(--color-text-muted)] mt-0.5">+S/{{ i.cheapest.shipping.toFixed(2) }} envío</p>
            </div>
          </div>
          <div class="mt-2 pt-2 border-t border-[color:var(--color-border-soft)] flex items-center justify-between">
            <div class="flex items-center gap-1.5">
              <StoreIcon :store-id="i.cheapest.storeId" size="xs" />
              <span class="text-[10px] text-[color:var(--color-text-secondary)] font-medium">{{ STORE_MAP[i.cheapest.storeId]?.name }}</span>
            </div>
            <span class="text-[10px] text-[color:var(--color-text-muted)]">+{{ i.cheapest.deliveryDays }}d</span>
          </div>
        </BaseCard>
      </div>
    </section>

    <section class="px-5 mt-6">
      <BaseCard variant="sunk" padding="md">
        <p class="text-xs font-semibold text-[color:var(--color-text-primary)]">Sobre este plan</p>
        <p class="text-[11px] text-[color:var(--color-text-secondary)] mt-1 leading-relaxed">
          Tino elige la mejor tienda para <strong>cada producto</strong>, no para toda la lista. Esto suele ahorrar 8-15% vs comprar todo en un solo lugar. Si prefieres una sola entrega, elige el plan "{{ STORE_MAP[bestStorePlan?.storeId ?? '']?.name ?? 'consolidado' }}" arriba.
        </p>
      </BaseCard>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useProductsStore } from '@/stores/useProductsStore'
import { STORE_MAP } from '@/data/stores'
import BaseCard from '@/components/ui/BaseCard.vue'
import BaseChip from '@/components/ui/BaseChip.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import ProductTile from '@/components/ui/ProductTile.vue'
import PriceTag from '@/components/ui/PriceTag.vue'
import StoreIcon from '@/components/ui/StoreIcon.vue'

const products = useProductsStore()

const wholesaler = computed(() => products.all.filter((p) => p.category === 'revender'))

const totalMargin = computed(() =>
  wholesaler.value.reduce((sum, p) => {
    const wholesale = p.offers.reduce((min, o) => (o.price < min.price ? o : min), p.offers[0])
    const retail = p.worstPrice
    return sum + (retail - wholesale.price) * (p.wholesale?.minUnits ?? 1) * 0.6 // Tino estimates 60% sell-through
  }, 0),
)
</script>

<template>
  <div class="flex-1 min-h-0 overflow-y-auto pb-6">
    <section class="px-5 pt-4">
      <div class="flex items-center gap-3 mb-2">
        <span class="size-12 rounded-2xl bg-gradient-to-br from-sole-400 to-sole-600 text-white grid place-items-center text-2xl">💼</span>
        <div>
          <h2 class="font-display text-2xl font-semibold text-[color:var(--color-tino-800)]">Modo revendedor</h2>
          <BaseChip tone="sole" size="sm">V2 · Próximamente</BaseChip>
        </div>
      </div>
      <p class="text-sm text-[color:var(--color-text-secondary)] mt-2 max-w-md">
        Compra al por mayor, vende al detalle. Tino calcula tu margen, encuentra los mejores mayoristas y te avisa cuando conviene reponer.
      </p>
    </section>

    <section class="px-5 mt-5">
      <BaseCard variant="card" padding="md" class="bg-gradient-to-br from-sole-50 to-sole-100">
        <p class="text-[11px] uppercase tracking-wider font-bold text-[color:var(--color-sole-700)]">Tu margen estimado</p>
        <PriceTag :amount="totalMargin" size="hero" />
        <p class="text-xs text-[color:var(--color-text-secondary)] mt-1">en {{ wholesaler.length }} productos candidatos · a la vuelta del mes</p>
      </BaseCard>
    </section>

    <section class="px-5 mt-6">
      <h3 class="font-display text-base font-semibold text-[color:var(--color-text-primary)] mb-3">Oportunidades mayoristas</h3>
      <div class="flex flex-col gap-2.5">
        <BaseCard
          v-for="p in wholesaler"
          :key="p.id"
          padding="md"
        >
          <div class="flex items-start gap-3">
            <ProductTile :product="p" size="md" />
            <div class="flex-1 min-w-0">
              <h4 class="font-semibold text-sm text-[color:var(--color-text-primary)] leading-tight line-clamp-2">{{ p.name }}</h4>
              <p class="text-[10px] text-[color:var(--color-text-muted)] mt-0.5">{{ p.brand }} · {{ p.wholesale?.bulkUnit }}</p>
              <div class="mt-2 flex items-center gap-2">
                <BaseChip tone="sole" size="sm">Margen {{ p.wholesale?.marginPct }}%</BaseChip>
                <BaseChip tone="tino" size="sm">Mín. {{ p.wholesale?.minUnits }} unid</BaseChip>
              </div>
            </div>
          </div>

          <div class="mt-3 grid grid-cols-3 gap-2 pt-3 border-t border-[color:var(--color-border-soft)]">
            <div>
              <p class="text-[10px] uppercase tracking-wider font-bold text-[color:var(--color-text-muted)]">Costo</p>
              <PriceTag :amount="p.bestPrice" size="md" />
            </div>
            <div>
              <p class="text-[10px] uppercase tracking-wider font-bold text-[color:var(--color-text-muted)]">Venta</p>
              <PriceTag :amount="p.bestPrice * 1.18" size="md" :emphasize="false" />
            </div>
            <div>
              <p class="text-[10px] uppercase tracking-wider font-bold text-[color:var(--color-sole-700)]">Ganancia</p>
              <PriceTag :amount="(p.bestPrice * 1.18) - p.bestPrice" size="md" />
            </div>
          </div>

          <div class="mt-3 flex items-center gap-2">
            <StoreIcon
              v-for="offer in p.offers"
              :key="offer.storeId"
              :store-id="offer.storeId"
              size="sm"
            />
            <span class="text-[10px] text-[color:var(--color-text-muted)] ml-1">{{ p.offers.length }} mayoristas verificados</span>
          </div>
        </BaseCard>
      </div>
    </section>

    <section class="px-5 mt-6">
      <BaseCard variant="sunk" padding="md">
        <p class="text-xs font-semibold text-[color:var(--color-text-primary)]">Cómo Tino te ayuda</p>
        <ul class="mt-2 space-y-1.5 text-xs text-[color:var(--color-text-secondary)]">
          <li class="flex items-start gap-2"><span class="text-[color:var(--color-tino-500)]">▸</span>Compara 2-3 mayoristas por producto en tiempo real</li>
          <li class="flex items-start gap-2"><span class="text-[color:var(--color-tino-500)]">▸</span>Calcula tu margen considerando flete y mermas</li>
          <li class="flex items-start gap-2"><span class="text-[color:var(--color-tino-500)]">▸</span>Predice la demanda según tu zona y temporada</li>
          <li class="flex items-start gap-2"><span class="text-[color:var(--color-tino-500)]">▸</span>Te avisa cuándo reponer antes que se agote</li>
        </ul>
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

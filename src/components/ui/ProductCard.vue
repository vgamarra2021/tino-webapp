<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import type { Product } from '@/types'
import { STORE_MAP } from '@/data/stores'
import ProductTile from './ProductTile.vue'
import SemaphoreBadge from './SemaphoreBadge.vue'
import PriceTag from './PriceTag.vue'
import Sparkline from './Sparkline.vue'
import TrustSeal from './TrustSeal.vue'

const props = withDefaults(
  defineProps<{
    product: Product
    layout?: 'list' | 'grid'
    showSparkline?: boolean
    highlight?: boolean
  }>(),
  { layout: 'list', showSparkline: true, highlight: false },
)

const router = useRouter()

const bestOffer = computed(() => {
  return props.product.offers.reduce((min, o) =>
    o.price + o.shipping < min.price + min.shipping ? o : min,
  props.product.offers[0])
})

const offer = bestOffer.value

const bestStore = computed(() => STORE_MAP[bestOffer.value.storeId])

const savedVsWorst = computed(() => {
  const worst = props.product.worstPrice
  const best = bestOffer.value.price
  return Math.max(0, worst - best)
})

const go = () => router.push(`/producto/${props.product.slug}`)
</script>

<template>
  <button
    type="button"
    class="w-full text-left bg-[color:var(--color-surface-card)] border border-[color:var(--color-border-soft)] rounded-3xl p-3 flex gap-3 transition hover:shadow-[var(--shadow-md)] active:scale-[0.99]"
    :class="highlight ? 'ring-2 ring-[color:var(--color-sole-300)]' : ''"
    @click="go"
  >
    <ProductTile :product="product" size="lg" />

    <div class="flex-1 min-w-0 flex flex-col gap-1.5">
      <div class="flex items-start gap-2">
        <div class="min-w-0 flex-1">
          <h3 class="font-semibold text-sm text-[color:var(--color-text-primary)] leading-tight line-clamp-2">
            {{ product.name }}
          </h3>
          <p class="text-xs text-[color:var(--color-text-muted)] mt-0.5">
            {{ product.brand }} · {{ product.unit }}
          </p>
        </div>
        <SemaphoreBadge :state="product.semantic" :confidence="product.semanticConfidence" compact />
      </div>

      <div class="flex items-end justify-between gap-2 mt-0.5">
        <div>
          <PriceTag :amount="bestOffer.price" :original="product.inflationFlag ? bestOffer.originalPrice : undefined" size="lg" />
          <p class="text-[10px] text-[color:var(--color-text-muted)] mt-0.5">
            en {{ bestStore?.shortName }} · +{{ bestOffer.deliveryDays }}d
          </p>
        </div>
        <div v-if="showSparkline" class="flex-shrink-0">
          <Sparkline :points="product.history" :width="80" :height="28" />
        </div>
      </div>

      <div v-if="savedVsWorst > 0 || product.inflationFlag" class="flex items-center gap-1.5 flex-wrap">
        <span v-if="savedVsWorst > 0" class="tino-chip !text-[10px] !h-5 !px-1.5 bg-[color:var(--color-sole-100)] !text-[color:var(--color-sole-700)] !border-transparent">
          S/{{ savedVsWorst.toFixed(2) }} vs máx
        </span>
        <span v-if="product.inflationFlag" class="tino-chip !text-[10px] !h-5 !px-1.5 bg-[color:var(--color-semantic-negative-soft)] !text-[color:var(--color-semantic-negative)] !border-transparent">
          ⚠️ Posible oferta inflada
        </span>
        <TrustSeal v-if="product.trust >= 90" :score="product.trust" compact />
      </div>
    </div>
  </button>
</template>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>

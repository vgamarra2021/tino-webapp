<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useProductsStore } from '@/stores/useProductsStore'
import BaseCard from '@/components/ui/BaseCard.vue'
import BaseChip from '@/components/ui/BaseChip.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import ProductCard from '@/components/ui/ProductCard.vue'
import PriceTag from '@/components/ui/PriceTag.vue'

const products = useProductsStore()
const router = useRouter()

// High value products: tech + electro
const highValue = products.all.filter((p) => p.category === 'tecnologia' || p.category === 'electro')

const checklist = [
  { label: '¿Cuándo lo vas a usar?', hint: 'Todos los días vs. ocasional cambia el valor de la inversión' },
  { label: '¿Necesitas última generación?', hint: 'A veces el modelo anterior tiene 90% del valor a 60% del precio' },
  { label: '¿Cuotas sin interés?', hint: 'BCP, BBVA y Ripley suelen ofrecer 12-18 cuotas sin interés en tech' },
  { label: '¿Garantía oficial en Perú?', hint: 'Productos gray-market (sin garantía local) son 15-20% más baratos' },
  { label: '¿Costo total de propiedad?', hint: 'Un equipo más eficiente energéticamente puede compensar el mayor precio' },
]
</script>

<template>
  <div class="flex-1 min-h-0 overflow-y-auto pb-6">
    <section class="px-5 pt-4">
      <div class="flex items-center gap-3 mb-2">
        <span class="size-12 rounded-2xl bg-[color:var(--color-tino-700)] text-white grid place-items-center text-2xl">🎓</span>
        <div>
          <h2 class="font-display text-2xl font-semibold text-[color:var(--color-tino-800)]">Asesor de alto valor</h2>
          <BaseChip tone="tino" size="sm">V2 · Próximamente</BaseChip>
        </div>
      </div>
      <p class="text-sm text-[color:var(--color-text-secondary)] mt-2 max-w-md">
        Compras grandes merecen un análisis más profundo. Te guiamos para que elijas bien, con cabeza fría.
      </p>
    </section>

    <section class="px-5 mt-5">
      <BaseCard variant="sunk" padding="md">
        <p class="text-[11px] uppercase tracking-wider font-bold text-[color:var(--color-tino-700)]">Antes de comprar, pregúntate</p>
        <ul class="mt-3 space-y-2.5">
          <li v-for="(item, i) in checklist" :key="i" class="flex items-start gap-2.5">
            <span class="size-6 rounded-full bg-[color:var(--color-tino-100)] text-[color:var(--color-tino-700)] grid place-items-center text-[10px] font-bold flex-shrink-0">{{ i + 1 }}</span>
            <div>
              <p class="text-sm font-semibold text-[color:var(--color-text-primary)]">{{ item.label }}</p>
              <p class="text-[11px] text-[color:var(--color-text-secondary)] mt-0.5">{{ item.hint }}</p>
            </div>
          </li>
        </ul>
      </BaseCard>
    </section>

    <section class="px-5 mt-6">
      <h3 class="font-display text-base font-semibold text-[color:var(--color-text-primary)] mb-3">Candidatos a "buena inversión"</h3>
      <p class="text-xs text-[color:var(--color-text-secondary)] mb-3">Tino revisó calidad, garantía, precio histórico y reseñas. Estos son los más balanceados hoy.</p>
      <div class="flex flex-col gap-2.5">
        <ProductCard
          v-for="p in highValue.slice(0, 3)"
          :key="p.id"
          :product="p"
        />
      </div>
    </section>

    <section class="px-5 mt-6">
      <BaseCard variant="card" padding="md" class="border-2 border-[color:var(--color-sole-300)]">
        <div class="flex items-start gap-3">
          <span class="text-2xl">💡</span>
          <div class="flex-1">
            <p class="text-sm font-semibold text-[color:var(--color-text-primary)]">¿Sabías que...?</p>
            <p class="text-[12px] text-[color:var(--color-text-secondary)] mt-1 leading-relaxed">
              Comprar el iPhone 15 en <strong>Cyber Wow (15 jul)</strong> en lugar de hoy te ahorraría ~S/380. Esperar 17 días vale la pena.
            </p>
            <BaseButton variant="soft" size="sm" class="mt-2" @click="router.push('/producto/iphone-15-128gb-negro')">
              Ver iPhone
            </BaseButton>
          </div>
        </div>
      </BaseCard>
    </section>

    <section class="px-5 mt-6">
      <BaseCard variant="sunk" padding="md">
        <p class="text-xs text-[color:var(--color-text-primary)] font-semibold">Próximamente en Tino Pro</p>
        <ul class="mt-2 space-y-1.5 text-xs text-[color:var(--color-text-secondary)]">
          <li class="flex items-center gap-2">
            <span class="text-[color:var(--color-sole-500)]">◐</span>
            Comparativa técnica detallada (specs lado a lado)
          </li>
          <li class="flex items-center gap-2">
            <span class="text-[color:var(--color-sole-500)]">◐</span>
            Calculadora de costo total (incluye envío, garantía, mantenimiento)
          </li>
          <li class="flex items-center gap-2">
            <span class="text-[color:var(--color-sole-500)]">◐</span>
            Asesoría 1:1 con un experto Tino
          </li>
          <li class="flex items-center gap-2">
            <span class="text-[color:var(--color-sole-500)]">◐</span>
            Alertas de momento óptimo para grandes compras
          </li>
        </ul>
      </BaseCard>
    </section>
  </div>
</template>

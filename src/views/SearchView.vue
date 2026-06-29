<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useProductsStore } from '@/stores/useProductsStore'
import { CATEGORIES } from '@/data/categories'
import ProductCard from '@/components/ui/ProductCard.vue'
import BaseChip from '@/components/ui/BaseChip.vue'

const route = useRoute()
const router = useRouter()
const products = useProductsStore()

const query = ref('')

onMounted(() => {
  if (typeof route.query.q === 'string') query.value = route.query.q
  if (typeof route.query.cat === 'string' && products.selectedCategory === 'all') {
    products.setCategory(route.query.cat as any)
  }
})

watch(query, (q) => {
  router.replace({ name: 'search', query: { q, cat: products.selectedCategory === 'all' ? undefined : products.selectedCategory } })
  products.setQuery(q)
})

const featuredIds = ['p-arroz-costeno-5kg', 'p-panadol-ultra-20tab', 'p-jbl-tune-510bt', 'p-iphone-15-128gb']
const featured = computed(() => featuredIds.map((id) => products.getById(id)).filter(Boolean) as any[])

const hasResults = computed(() => products.filtered.length > 0)
</script>

<template>
  <div class="flex-1 min-h-0 flex flex-col">
    <!-- Search input -->
    <header class="px-4 pt-3 pb-2">
      <div class="relative">
        <svg viewBox="0 0 24 24" class="size-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-[color:var(--color-text-muted)]" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <input
          v-model="query"
          type="search"
          placeholder="Buscar producto, marca o tienda..."
          class="w-full h-12 pl-11 pr-10 bg-[color:var(--color-surface-card)] border border-[color:var(--color-border-soft)] rounded-2xl text-sm text-[color:var(--color-text-primary)] placeholder:text-[color:var(--color-text-muted)] focus:outline-none focus:border-[color:var(--color-tino-400)] focus:ring-2 focus:ring-[color:var(--color-tino-100)] transition"
        />
        <button
          v-if="query"
          type="button"
          class="absolute right-2.5 top-1/2 -translate-y-1/2 size-7 rounded-full grid place-items-center text-[color:var(--color-text-muted)] hover:bg-[color:var(--color-surface-sunk)]"
          aria-label="Limpiar búsqueda"
          @click="query = ''"
        >
          <svg viewBox="0 0 24 24" class="size-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
        </button>
      </div>

      <!-- Category pills -->
      <div class="mt-3 -mx-1 px-1 overflow-x-auto scrollbar-none">
        <div class="flex items-center gap-1.5 w-max">
          <button
            type="button"
            class="tino-chip transition h-8"
            :class="products.selectedCategory === 'all'
              ? '!bg-[color:var(--color-tino-700)] !text-white !border-transparent'
              : ''"
            @click="products.setCategory('all')"
          >Todo</button>
          <button
            v-for="cat in CATEGORIES"
            :key="cat.id"
            type="button"
            class="tino-chip transition h-8"
            :class="products.selectedCategory === cat.id
              ? '!bg-[color:var(--color-tino-700)] !text-white !border-transparent'
              : ''"
            @click="products.setCategory(cat.id)"
          >
            <span>{{ cat.emoji }}</span>
            {{ cat.label }}
          </button>
        </div>
      </div>
    </header>

    <!-- Results -->
    <div class="flex-1 min-h-0 overflow-y-auto px-4 pb-6">
      <!-- No query: show featured + categories -->
      <template v-if="!query">
        <section class="mt-2">
          <h3 class="font-display text-base font-semibold text-[color:var(--color-text-primary)] mb-3">
            Comparados ahora mismo
          </h3>
          <div class="flex flex-col gap-2.5">
            <ProductCard v-for="p in featured" :key="p.id" :product="p" />
          </div>
        </section>

        <section class="mt-7">
          <h3 class="font-display text-base font-semibold text-[color:var(--color-text-primary)] mb-3">
            Categorías populares
          </h3>
          <div class="grid grid-cols-2 gap-2.5">
            <button
              v-for="cat in CATEGORIES"
              :key="cat.id"
              type="button"
              class="bg-[color:var(--color-surface-card)] border border-[color:var(--color-border-soft)] rounded-2xl p-3 flex flex-col items-start gap-2 text-left transition hover:border-[color:var(--color-tino-300)] active:scale-[0.98]"
              @click="products.setCategory(cat.id)"
            >
              <span :class="['size-10 rounded-xl grid place-items-center text-xl bg-gradient-to-br', cat.hue]">
                {{ cat.emoji }}
              </span>
              <div>
                <p class="font-semibold text-sm text-[color:var(--color-text-primary)] leading-tight">{{ cat.label }}</p>
                <p class="text-[11px] text-[color:var(--color-text-muted)] mt-0.5">{{ cat.blurb }}</p>
              </div>
            </button>
          </div>
        </section>
      </template>

      <!-- With query: show filtered -->
      <template v-else>
        <div v-if="!hasResults" class="text-center py-12">
          <span class="text-4xl block mb-3">🔎</span>
          <h3 class="font-display text-lg font-semibold text-[color:var(--color-text-primary)]">Sin resultados</h3>
          <p class="text-sm text-[color:var(--color-text-secondary)] mt-1">Tino no encontró "{{ query }}". Prueba con otra marca o palabra.</p>
        </div>
        <div v-else class="mt-2 flex flex-col gap-2.5">
          <header class="flex items-center justify-between">
            <p class="text-xs text-[color:var(--color-text-secondary)]">
              <strong class="text-[color:var(--color-text-primary)]">{{ products.filtered.length }}</strong> resultados
              <span v-if="products.selectedCategory !== 'all'">en {{ CATEGORIES.find((c) => c.id === products.selectedCategory)?.label }}</span>
            </p>
            <BaseChip tone="tino" size="sm">
              <span class="size-1.5 rounded-full bg-[color:var(--color-tino-500)]" />
              Actualizado ahora
            </BaseChip>
          </header>
          <ProductCard
            v-for="p in products.filtered"
            :key="p.id"
            :product="p"
          />
        </div>
      </template>
    </div>
  </div>
</template>

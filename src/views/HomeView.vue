<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/useUserStore'
import { useProductsStore } from '@/stores/useProductsStore'
import { useAlertsStore } from '@/stores/useAlertsStore'
import { CATEGORIES } from '@/data/categories'
import ProductCard from '@/components/ui/ProductCard.vue'
import SuggestionCard from '@/components/ui/SuggestionCard.vue'
import AlertCard from '@/components/ui/AlertCard.vue'
import CampaignCard from '@/components/ui/CampaignCard.vue'
import BaseCard from '@/components/ui/BaseCard.vue'
import BaseChip from '@/components/ui/BaseChip.vue'
import Avatar from '@/components/ui/Avatar.vue'
import TrustSeal from '@/components/ui/TrustSeal.vue'
import PriceTag from '@/components/ui/PriceTag.vue'

const router = useRouter()
const user = useUserStore()
const products = useProductsStore()
const alerts = useAlertsStore()

const greeting = computed(() => {
  const h = new Date('2026-06-28T09:00:00Z').getHours()
  if (h < 12) return 'Buenos días'
  if (h < 18) return 'Buenas tardes'
  return 'Buenas noches'
})

const quickCategories = CATEGORIES.slice(0, 6)
const topSuggestions = computed(() => alerts.suggestions.slice(0, 3))
const recentAlerts = computed(() => alerts.alerts.slice(0, 2))
const followedProducts = computed(() => products.followed.slice(0, 3))
</script>

<template>
  <div class="flex-1 min-h-0 overflow-y-auto pb-4">
    <!-- HERO -->
    <section class="px-5 pt-4">
      <div class="flex items-center gap-3 mb-4">
        <Avatar :name="user.persona.name" :initials="user.persona.initials" size="md" ring />
        <div class="flex-1 min-w-0">
          <p class="text-xs text-[color:var(--color-text-muted)]">{{ greeting }},</p>
          <h2 class="font-display text-lg font-semibold text-[color:var(--color-text-primary)] truncate">
            {{ user.persona.name }} 👋
          </h2>
        </div>
        <BaseChip tone="tino" size="md">
          <span class="size-1.5 rounded-full bg-[color:var(--color-tino-500)]" />
          {{ user.persona.level === 'ahorrador' ? 'Nivel ahorrador' : user.persona.level }}
        </BaseChip>
      </div>

      <!-- Savings hero card -->
      <BaseCard variant="card" padding="lg" class="relative overflow-hidden tino-grain">
        <div class="absolute -top-12 -right-12 size-44 rounded-full bg-[color:var(--color-sole-200)] opacity-50 blur-2xl" />
        <div class="absolute -bottom-16 -left-16 size-44 rounded-full bg-[color:var(--color-tino-200)] opacity-40 blur-2xl" />

        <div class="relative">
          <div class="flex items-center gap-2 mb-2">
            <span class="text-[11px] font-bold uppercase tracking-[0.18em] text-[color:var(--color-sole-600)]">
              Has ahorrado este mes
            </span>
            <BaseChip tone="sole" size="sm">
              <svg viewBox="0 0 24 24" class="size-3" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
                <path d="M7 17l5-5 4 4M17 7v4M17 7h-4" />
              </svg>
              +12% vs mayo
            </BaseChip>
          </div>
          <PriceTag :amount="user.monthSaved" size="hero" />
          <p class="text-sm text-[color:var(--color-text-secondary)] mt-1">
            En <strong class="text-[color:var(--color-text-primary)]">{{ user.persona.decisionsHelped }} decisiones</strong> ·
            Tino verificó <strong class="text-[color:var(--color-text-primary)]">{{ user.persona.offersVerified }} ofertas</strong>
          </p>

          <!-- Progress to next level -->
          <div class="mt-4 pt-4 border-t border-[color:var(--color-border-soft)]">
            <div class="flex items-center justify-between mb-1.5">
              <span class="text-[11px] text-[color:var(--color-text-secondary)]">
                Faltan <strong class="text-[color:var(--color-text-primary)]">S/{{ user.persona.nextLevelSavings }}</strong> para <strong class="text-[color:var(--color-sole-600)]">Tino Pro</strong>
              </span>
              <span class="text-[11px] font-mono text-[color:var(--color-text-muted)]">{{ user.persona.levelProgress }}%</span>
            </div>
            <div class="h-2 rounded-full bg-[color:var(--color-surface-sunk)] overflow-hidden">
              <span class="block h-full rounded-full bg-gradient-to-r from-[color:var(--color-sole-400)] to-[color:var(--color-sole-600)]" :style="{ width: `${user.persona.levelProgress}%` }" />
            </div>
          </div>
        </div>
      </BaseCard>
    </section>

    <!-- QUICK SEARCH -->
    <section class="px-5 mt-5">
      <button
        type="button"
        class="w-full bg-[color:var(--color-surface-card)] border border-[color:var(--color-border-soft)] rounded-2xl h-12 px-4 flex items-center gap-3 transition hover:border-[color:var(--color-tino-300)]"
        @click="router.push('/buscar')"
      >
        <svg viewBox="0 0 24 24" class="size-5 text-[color:var(--color-text-muted)]" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <span class="text-sm text-[color:var(--color-text-muted)] flex-1 text-left">Busca un producto, Tino lo compara...</span>
        <span class="tino-chip !text-[10px] !h-5 !px-1.5">⌘K</span>
      </button>
    </section>

    <!-- CATEGORIES -->
    <section class="px-5 mt-6">
      <header class="flex items-center justify-between mb-3">
        <h3 class="font-display text-base font-semibold text-[color:var(--color-text-primary)]">
          Explora por categoría
        </h3>
        <button
          type="button"
          class="text-xs font-semibold text-[color:var(--color-tino-700)] hover:underline"
          @click="router.push('/buscar')"
        >Ver todas</button>
      </header>
      <div class="grid grid-cols-3 gap-2.5">
        <button
          v-for="cat in quickCategories"
          :key="cat.id"
          type="button"
          class="group relative bg-[color:var(--color-surface-card)] border border-[color:var(--color-border-soft)] rounded-2xl p-3 flex flex-col items-start gap-2 text-left transition hover:border-[color:var(--color-tino-300)] hover:shadow-[var(--shadow-sm)] active:scale-[0.98]"
          @click="router.push({ name: 'search', query: { cat: cat.id } })"
        >
          <span :class="['size-10 rounded-xl grid place-items-center text-xl bg-gradient-to-br', cat.hue]">
            {{ cat.emoji }}
          </span>
          <div>
            <p class="font-semibold text-xs text-[color:var(--color-text-primary)] leading-tight">{{ cat.label }}</p>
            <p class="text-[10px] text-[color:var(--color-text-muted)] mt-0.5 line-clamp-1">{{ cat.blurb }}</p>
          </div>
        </button>
      </div>
    </section>

    <!-- AI SUGGESTIONS -->
    <section v-if="topSuggestions.length" class="px-5 mt-7">
      <header class="flex items-center justify-between mb-3">
        <div class="flex items-center gap-2">
          <h3 class="font-display text-base font-semibold text-[color:var(--color-text-primary)]">
            Tino te sugiere
          </h3>
          <span class="text-[10px] font-bold uppercase tracking-wider text-[color:var(--color-sole-600)] flex items-center gap-1">
            <span class="size-1.5 rounded-full bg-[color:var(--color-sole-500)] animate-pulse" />
            IA
          </span>
        </div>
        <button
          type="button"
          class="text-xs font-semibold text-[color:var(--color-tino-700)] hover:underline"
          @click="router.push('/asistente')"
        >Hablar con Tino</button>
      </header>
      <div class="flex flex-col gap-2.5">
        <SuggestionCard
          v-for="s in topSuggestions"
          :key="s.id"
          :suggestion="s"
        />
      </div>
    </section>

    <!-- RECENT ALERTS -->
    <section v-if="recentAlerts.length" class="px-5 mt-7">
      <header class="flex items-center justify-between mb-3">
        <h3 class="font-display text-base font-semibold text-[color:var(--color-text-primary)]">
          Para ti ahora
        </h3>
        <button
          type="button"
          class="text-xs font-semibold text-[color:var(--color-tino-700)] hover:underline"
          @click="router.push('/alertas')"
        >Ver todas</button>
      </header>
      <div class="flex flex-col gap-2.5">
        <AlertCard
          v-for="a in recentAlerts"
          :key="a.id"
          :alert="a"
        />
      </div>
    </section>

    <!-- FOLLOWED PRODUCTS -->
    <section v-if="followedProducts.length" class="px-5 mt-7">
      <header class="flex items-center justify-between mb-3">
        <h3 class="font-display text-base font-semibold text-[color:var(--color-text-primary)]">
          Sigues a estos productos
        </h3>
        <button
          type="button"
          class="text-xs font-semibold text-[color:var(--color-tino-700)] hover:underline"
          @click="router.push({ name: 'shopping-list' })"
        >Tu lista</button>
      </header>
      <div class="flex flex-col gap-2.5">
        <ProductCard
          v-for="p in followedProducts"
          :key="p.id"
          :product="p"
        />
      </div>
    </section>

    <!-- CAMPAIGNS -->
    <section v-if="alerts.upcomingCampaigns.length" class="px-5 mt-7">
      <header class="flex items-center justify-between mb-3">
        <h3 class="font-display text-base font-semibold text-[color:var(--color-text-primary)]">
          Próximas campañas
        </h3>
        <button
          type="button"
          class="text-xs font-semibold text-[color:var(--color-tino-700)] hover:underline"
          @click="router.push('/campanas')"
        >Calendario</button>
      </header>
      <div class="flex flex-col gap-2.5">
        <CampaignCard
          v-for="c in alerts.upcomingCampaigns.slice(0, 2)"
          :key="c.id"
          :campaign="c"
        />
      </div>
    </section>

    <!-- TRUST FOOTER -->
    <section class="px-5 mt-7 mb-2">
      <BaseCard variant="sunk" padding="md" class="flex items-center gap-3">
        <span class="size-10 rounded-2xl bg-[color:var(--color-tino-700)] text-white grid place-items-center">
          <svg viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          </svg>
        </span>
        <div class="flex-1 min-w-0">
          <p class="font-semibold text-sm text-[color:var(--color-text-primary)]">
            Tino es 100% neutral
          </p>
          <p class="text-xs text-[color:var(--color-text-secondary)]">
            No vendemos tus datos · Ganamos una comisión cuando compras, sin sesgar el ranking.
          </p>
        </div>
        <button
          type="button"
          class="text-xs font-semibold text-[color:var(--color-tino-700)] hover:underline whitespace-nowrap"
          @click="router.push('/confianza')"
        >Saber más</button>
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

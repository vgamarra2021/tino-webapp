<script setup lang="ts">
import { computed, ref } from 'vue'
import { useAlertsStore } from '@/stores/useAlertsStore'
import AlertCard from '@/components/ui/AlertCard.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import BaseChip from '@/components/ui/BaseChip.vue'

const alerts = useAlertsStore()
const filter = ref<'all' | 'unread' | 'opportunities'>('all')

const filtered = computed(() => {
  if (filter.value === 'unread') return alerts.alerts.filter((a) => a.unread)
  if (filter.value === 'opportunities') return alerts.alerts.filter((a) => a.kind === 'price-drop' || a.kind === 'fake-offer' || a.kind === 'campaign' || a.kind === 'wholesale' || a.kind === 'tip')
  return alerts.alerts
})

const totalImpact = computed(() => alerts.alerts.filter((a) => a.impact > 0).reduce((sum, a) => sum + a.impact, 0))
</script>

<template>
  <div class="flex-1 min-h-0 overflow-y-auto pb-6">
    <section class="px-5 pt-4">
      <div class="flex items-baseline justify-between">
        <h2 class="font-display text-2xl font-semibold text-[color:var(--color-tino-800)]">Tus alertas</h2>
        <BaseButton v-if="alerts.unreadCount > 0" variant="ghost" size="sm" @click="alerts.markAllRead()">
          Marcar leídas
        </BaseButton>
      </div>
      <p class="text-sm text-[color:var(--color-text-secondary)] mt-1">Tino te avisa cuando algo importante pasa.</p>
    </section>

    <!-- Impact summary -->
    <section v-if="totalImpact > 0" class="px-5 mt-4">
      <div class="bg-gradient-to-br from-sole-100 to-sole-200 rounded-3xl p-4 flex items-center gap-3">
        <span class="text-3xl">💰</span>
        <div class="flex-1 min-w-0">
          <p class="text-[11px] uppercase tracking-wider font-bold text-[color:var(--color-sole-700)]">Impacto potencial de tus alertas</p>
          <p class="font-display text-2xl font-semibold text-[color:var(--color-sole-700)]">
            S/{{ totalImpact.toFixed(2) }}
          </p>
        </div>
      </div>
    </section>

    <!-- Filter chips -->
    <section class="px-5 mt-5">
      <div class="flex items-center gap-1.5 -mx-1 px-1 overflow-x-auto scrollbar-none">
        <button
          type="button"
          class="tino-chip transition h-8"
          :class="filter === 'all' ? '!bg-[color:var(--color-tino-700)] !text-white !border-transparent' : ''"
          @click="filter = 'all'"
        >Todas ({{ alerts.alerts.length }})</button>
        <button
          type="button"
          class="tino-chip transition h-8"
          :class="filter === 'unread' ? '!bg-[color:var(--color-tino-700)] !text-white !border-transparent' : ''"
          @click="filter = 'unread'"
        >Sin leer ({{ alerts.unreadCount }})</button>
        <button
          type="button"
          class="tino-chip transition h-8"
          :class="filter === 'opportunities' ? '!bg-[color:var(--color-tino-700)] !text-white !border-transparent' : ''"
          @click="filter = 'opportunities'"
        >Oportunidades</button>
      </div>
    </section>

    <!-- List -->
    <section class="px-5 mt-4">
      <div v-if="filtered.length === 0" class="text-center py-12">
        <span class="text-4xl block mb-3">🔕</span>
        <h3 class="font-display text-lg font-semibold text-[color:var(--color-text-primary)]">Sin alertas</h3>
        <p class="text-sm text-[color:var(--color-text-secondary)] mt-1">Tino te avisará aquí cuando algo cambie.</p>
      </div>
      <div v-else class="flex flex-col gap-2.5">
        <AlertCard
          v-for="a in filtered"
          :key="a.id"
          :alert="a"
          @click="alerts.markRead(a.id)"
        />
      </div>
    </section>

    <!-- Manage preferences -->
    <section class="px-5 mt-6">
      <BaseChip tone="neutral" size="md" class="w-full justify-center !h-12 !text-xs">
        🔔 Personaliza tus alertas en Privacidad
      </BaseChip>
    </section>
  </div>
</template>

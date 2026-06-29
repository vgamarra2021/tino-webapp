<script setup lang="ts">
import { useAlertsStore } from '@/stores/useAlertsStore'
import CampaignCard from '@/components/ui/CampaignCard.vue'
import BaseCard from '@/components/ui/BaseCard.vue'

const alerts = useAlertsStore()
</script>

<template>
  <div class="flex-1 min-h-0 overflow-y-auto pb-6">
    <section class="px-5 pt-4">
      <h2 class="font-display text-2xl font-semibold text-[color:var(--color-tino-800)]">Próximas campañas</h2>
      <p class="text-sm text-[color:var(--color-text-secondary)] mt-1">Tino monitorea las campañas del Perú y predice los descuentos reales.</p>
    </section>

    <section v-if="alerts.activeCampaigns.length" class="px-5 mt-5">
      <h3 class="text-[11px] uppercase tracking-wider font-bold text-[color:var(--color-text-muted)] mb-2 px-1">En vivo ahora</h3>
      <div class="flex flex-col gap-2.5">
        <CampaignCard
          v-for="c in alerts.activeCampaigns"
          :key="c.id"
          :campaign="c"
          variant="active"
        />
      </div>
    </section>

    <section class="px-5 mt-5">
      <h3 class="text-[11px] uppercase tracking-wider font-bold text-[color:var(--color-text-muted)] mb-2 px-1">Calendario</h3>
      <div class="flex flex-col gap-2.5">
        <CampaignCard
          v-for="c in alerts.upcomingCampaigns"
          :key="c.id"
          :campaign="c"
        />
      </div>
    </section>

    <section class="px-5 mt-6">
      <BaseCard variant="sunk" padding="md">
        <p class="text-sm font-semibold text-[color:var(--color-text-primary)]">💡 Tip Tino</p>
        <p class="text-[11px] text-[color:var(--color-text-secondary)] mt-1 leading-relaxed">
          El descuento "real" suele ser 8-15% menor al anunciado. Tino analiza el histórico de 5 años para predecir el descuento verdadero de cada campaña.
        </p>
      </BaseCard>
    </section>
  </div>
</template>

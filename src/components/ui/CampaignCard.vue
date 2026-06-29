<script setup lang="ts">
import type { Campaign } from '@/types'
import { STORE_MAP } from '@/data/stores'
import BaseCard from './BaseCard.vue'

const props = defineProps<{ campaign: Campaign; variant?: 'default' | 'active' }>()

const storeNames = props.campaign.storeIds
  .map((id) => STORE_MAP[id]?.shortName)
  .filter(Boolean)
  .join(' · ')

const daysToStart = () => {
  const today = new Date('2026-06-28')
  const start = new Date(props.campaign.startsAt)
  return Math.ceil((start.getTime() - today.getTime()) / 86_400_000)
}

const isActive = () => {
  const today = new Date('2026-06-28')
  return today >= new Date(props.campaign.startsAt) && today <= new Date(props.campaign.endsAt)
}
</script>

<template>
  <BaseCard padding="md" class="flex flex-col gap-3">
    <div class="flex items-start gap-3">
      <span class="size-10 rounded-2xl bg-[color:var(--color-sole-100)] grid place-items-center text-xl">🎯</span>
      <div class="flex-1 min-w-0">
        <div class="flex items-center gap-2">
          <h3 class="font-display text-lg font-semibold text-[color:var(--color-text-primary)] leading-tight">
            {{ campaign.name }}
          </h3>
        </div>
        <p class="text-xs text-[color:var(--color-text-muted)] mt-0.5">
          {{ storeNames }}
        </p>
      </div>
      <div class="text-right">
        <div class="font-display text-2xl font-semibold text-[color:var(--color-sole-600)] leading-none">
          ~{{ campaign.predictedDiscount }}%
        </div>
        <div class="text-[10px] text-[color:var(--color-text-muted)] mt-0.5">descuento estimado</div>
      </div>
    </div>

    <p class="text-xs text-[color:var(--color-text-secondary)] leading-relaxed">
      {{ campaign.blurb }}
    </p>

    <div class="flex items-center justify-between">
      <div class="text-[10px] text-[color:var(--color-text-muted)] font-mono">
        {{ new Date(campaign.startsAt).toLocaleDateString('es-PE', { day: '2-digit', month: 'short' }) }}
        →
        {{ new Date(campaign.endsAt).toLocaleDateString('es-PE', { day: '2-digit', month: 'short' }) }}
      </div>
      <div v-if="isActive()" class="tino-chip !text-[10px] !h-5 !px-1.5 bg-[color:var(--color-semantic-positive-soft)] !text-[color:var(--color-semantic-positive)] !border-transparent">
        <span class="size-1.5 rounded-full bg-[color:var(--color-semantic-positive)] animate-pulse" />
        EN VIVO
      </div>
      <div v-else class="tino-chip !text-[10px] !h-5 !px-1.5">
        Empieza en {{ daysToStart() }}d
      </div>
    </div>
  </BaseCard>
</template>

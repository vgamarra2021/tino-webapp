<script setup lang="ts">
import { useUserStore } from '@/stores/useUserStore'
import BaseCard from '@/components/ui/BaseCard.vue'
import BaseChip from '@/components/ui/BaseChip.vue'

const user = useUserStore()
</script>

<template>
  <div class="flex-1 min-h-0 overflow-y-auto pb-6">
    <section class="px-5 pt-4">
      <h2 class="font-display text-2xl font-semibold text-[color:var(--color-tino-800)]">Privacidad y datos</h2>
      <p class="text-sm text-[color:var(--color-text-secondary)] mt-1">Tú decides qué compartes. Siempre.</p>
    </section>

    <section class="px-5 mt-5">
      <BaseCard variant="sunk" padding="md" class="flex items-start gap-3">
        <span class="size-9 rounded-xl bg-[color:var(--color-tino-700)] text-white grid place-items-center flex-shrink-0">
          <svg viewBox="0 0 24 24" class="size-4" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            <path d="m9 12 2 2 4-4" />
          </svg>
        </span>
        <div class="flex-1 min-w-0">
          <p class="text-sm font-semibold text-[color:var(--color-text-primary)]">Cumplimos la Ley 29733</p>
          <p class="text-[11px] text-[color:var(--color-text-secondary)] mt-0.5 leading-relaxed">
            Ley de Protección de Datos Personales del Perú. Tino nunca vende ni comparte tu información personal con terceros sin tu consentimiento explícito.
          </p>
        </div>
      </BaseCard>
    </section>

    <section class="px-5 mt-6">
      <h3 class="text-[11px] uppercase tracking-wider font-bold text-[color:var(--color-text-muted)] mb-2 px-1">Lo que compartes</h3>
      <BaseCard padding="none" class="overflow-hidden">
        <div v-for="(pref, i) in [
          { key: 'shareHistory', title: 'Historial de compras', body: 'Permite recomendaciones más precisas', icon: '🛒' },
          { key: 'shareBudget', title: 'Presupuesto del hogar', body: 'Tino te alerta cuando te acercas al límite', icon: '💰' },
          { key: 'shareLocation', title: 'Ubicación', body: 'Para avisarte de tiendas cercanas y delivery rápido', icon: '📍' },
          { key: 'personalization', title: 'Personalización con IA', body: 'Recomendaciones ajustadas a ti', icon: '🤖' },
          { key: 'analytics', title: 'Analítica anónima', body: 'Mejora el producto. Sin datos personales.', icon: '📊' },
        ]" :key="pref.key"
          class="px-4 py-3 flex items-center gap-3"
          :class="i < 4 ? 'border-b border-[color:var(--color-border-soft)]' : ''"
        >
          <span class="text-2xl">{{ pref.icon }}</span>
          <div class="flex-1 min-w-0">
            <p class="text-sm font-medium text-[color:var(--color-text-primary)]">{{ pref.title }}</p>
            <p class="text-[10px] text-[color:var(--color-text-muted)] mt-0.5">{{ pref.body }}</p>
          </div>
          <button
            type="button"
            role="switch"
            :aria-checked="user.preferences[pref.key as keyof typeof user.preferences]"
            class="relative w-11 h-7 rounded-full transition"
            :class="user.preferences[pref.key as keyof typeof user.preferences]
              ? 'bg-[color:var(--color-tino-600)]'
              : 'bg-[color:var(--color-border-strong)]'"
            @click="user.setPreference(pref.key as any, !user.preferences[pref.key as keyof typeof user.preferences])"
          >
            <span
              class="absolute top-1 size-5 rounded-full bg-white shadow-sm transition"
              :class="user.preferences[pref.key as keyof typeof user.preferences] ? 'left-5' : 'left-1'"
            />
          </button>
        </div>
      </BaseCard>
    </section>

    <section class="px-5 mt-6">
      <h3 class="text-[11px] uppercase tracking-wider font-bold text-[color:var(--color-text-muted)] mb-2 px-1">Tus derechos</h3>
      <BaseCard padding="md">
        <ul class="space-y-2.5 text-sm">
          <li class="flex items-start gap-2">
            <span class="text-[color:var(--color-semantic-positive)]">✓</span>
            <span class="text-[color:var(--color-text-primary)]">Acceder a todos los datos que Tino tiene sobre ti</span>
          </li>
          <li class="flex items-start gap-2">
            <span class="text-[color:var(--color-semantic-positive)]">✓</span>
            <span class="text-[color:var(--color-text-primary)]">Rectificar información incorrecta</span>
          </li>
          <li class="flex items-start gap-2">
            <span class="text-[color:var(--color-semantic-positive)]">✓</span>
            <span class="text-[color:var(--color-text-primary)]">Eliminar tu cuenta y todos los datos asociados</span>
          </li>
          <li class="flex items-start gap-2">
            <span class="text-[color:var(--color-semantic-positive)]">✓</span>
            <span class="text-[color:var(--color-text-primary)]">Revocar cualquier permiso en cualquier momento</span>
          </li>
        </ul>
        <div class="mt-3 pt-3 border-t border-[color:var(--color-border-soft)] flex gap-2">
          <BaseChip tone="tino" size="sm">📥 Descargar mis datos</BaseChip>
          <BaseChip tone="negative" size="sm">🗑 Eliminar cuenta</BaseChip>
        </div>
      </BaseCard>
    </section>

    <section class="px-5 mt-6 text-center">
      <p class="text-[10px] text-[color:var(--color-text-muted)]">
        ¿Dudas? Escríbenos a <a href="mailto:privacidad@tino.pe" class="underline">privacidad@tino.pe</a>
      </p>
    </section>
  </div>
</template>

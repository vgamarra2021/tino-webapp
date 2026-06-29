<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/useUserStore'
import Avatar from '@/components/ui/Avatar.vue'
import BaseCard from '@/components/ui/BaseCard.vue'
import BaseChip from '@/components/ui/BaseChip.vue'
import PriceTag from '@/components/ui/PriceTag.vue'
import TrustSeal from '@/components/ui/TrustSeal.vue'

const user = useUserStore()
const router = useRouter()

const items = [
  { icon: '🛒', label: 'Mi lista',  to: '/lista' },
  { icon: '💰', label: 'Mi ahorro', to: '/ahorro' },
  { icon: '📊', label: 'Presupuesto', to: '/presupuesto' },
  { icon: '💬', label: 'Hablar con Tino', to: '/asistente' },
  { icon: '🔔', label: 'Alertas', to: '/alertas' },
  { icon: '🎯', label: 'Próximas campañas', to: '/campanas' },
  { icon: '💼', label: 'Modo revendedor', to: '/revender' },
  { icon: '🎓', label: 'Asesor de alto valor', to: '/asesor' },
  { icon: '❓', label: '¿Pagué bien?', to: '/post-compra' },
]

const settings = [
  { icon: '🔒', label: 'Privacidad y datos', to: '/privacidad' },
  { icon: '🤝', label: 'Cómo gana dinero Tino', to: '/confianza' },
]
</script>

<template>
  <div class="flex-1 min-h-0 overflow-y-auto pb-6">
    <section class="px-5 pt-6 pb-4 text-center">
      <Avatar :name="user.persona.name" :initials="user.persona.initials" size="xl" class="mx-auto mb-3" />
      <h2 class="font-display text-2xl font-semibold text-[color:var(--color-tino-800)]">{{ user.persona.name }}</h2>
      <p class="text-xs text-[color:var(--color-text-muted)] mt-1">
        {{ user.persona.district }}, {{ user.persona.city }} · desde {{ user.persona.memberSince }}
      </p>
      <div class="mt-3 flex items-center justify-center gap-1.5 flex-wrap">
        <BaseChip tone="tino" size="sm">
          <svg viewBox="0 0 24 24" class="size-3" fill="currentColor"><path d="M12 2 14 8 20 8 15 12 17 18 12 14 7 18 9 12 4 8 10 8z"/></svg>
          {{ user.persona.level }}
        </BaseChip>
        <TrustSeal :score="user.persona.trustScore" />
      </div>
    </section>

    <section class="px-5">
      <BaseCard variant="card" padding="md" class="bg-gradient-to-br from-tino-50 to-cream-100">
        <p class="text-[11px] uppercase tracking-wider font-bold text-[color:var(--color-tino-700)]">Total ahorrado</p>
        <PriceTag :amount="user.persona.totalSaved" size="xl" />
        <p class="text-xs text-[color:var(--color-text-secondary)] mt-1">+ S/{{ user.monthSaved.toFixed(2) }} este mes</p>
      </BaseCard>
    </section>

    <section class="px-5 mt-6">
      <h3 class="text-[11px] uppercase tracking-wider font-bold text-[color:var(--color-text-muted)] mb-2 px-1">Tu cuenta</h3>
      <BaseCard padding="none" class="overflow-hidden">
        <button
          v-for="(item, i) in items"
          :key="item.to"
          type="button"
          class="w-full px-4 py-3 flex items-center gap-3 transition hover:bg-[color:var(--color-surface-sunk)] text-left"
          :class="i < items.length - 1 ? 'border-b border-[color:var(--color-border-soft)]' : ''"
          @click="router.push(item.to)"
        >
          <span class="size-9 rounded-xl bg-[color:var(--color-surface-sunk)] grid place-items-center text-lg">{{ item.icon }}</span>
          <span class="flex-1 text-sm font-medium text-[color:var(--color-text-primary)]">{{ item.label }}</span>
          <svg viewBox="0 0 24 24" class="size-4 text-[color:var(--color-text-muted)]" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="m9 18 6-6-6-6"/>
          </svg>
        </button>
      </BaseCard>
    </section>

    <section class="px-5 mt-6">
      <h3 class="text-[11px] uppercase tracking-wider font-bold text-[color:var(--color-text-muted)] mb-2 px-1">Privacidad y confianza</h3>
      <BaseCard padding="none" class="overflow-hidden">
        <button
          v-for="(item, i) in settings"
          :key="item.to"
          type="button"
          class="w-full px-4 py-3 flex items-center gap-3 transition hover:bg-[color:var(--color-surface-sunk)] text-left"
          :class="i < settings.length - 1 ? 'border-b border-[color:var(--color-border-soft)]' : ''"
          @click="router.push(item.to)"
        >
          <span class="size-9 rounded-xl bg-[color:var(--color-surface-sunk)] grid place-items-center text-lg">{{ item.icon }}</span>
          <span class="flex-1 text-sm font-medium text-[color:var(--color-text-primary)]">{{ item.label }}</span>
          <svg viewBox="0 0 24 24" class="size-4 text-[color:var(--color-text-muted)]" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="m9 18 6-6-6-6"/>
          </svg>
        </button>
      </BaseCard>
    </section>

    <section class="px-5 mt-6">
      <button
        type="button"
        class="w-full text-center text-xs font-semibold text-[color:var(--color-text-muted)] hover:text-[color:var(--color-semantic-negative)] py-3"
        @click="user.reset()"
      >Cerrar sesión y reiniciar demo</button>
      <p class="text-center text-[10px] text-[color:var(--color-text-muted)] mt-1">
        Tino v1.0 · Hecho con cariño en 🇵🇪
      </p>
    </section>
  </div>
</template>

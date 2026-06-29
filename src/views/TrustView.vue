<script setup lang="ts">
import { useRouter } from 'vue-router'
import BaseCard from '@/components/ui/BaseCard.vue'
import BaseChip from '@/components/ui/BaseChip.vue'
import BaseButton from '@/components/ui/BaseButton.vue'

const router = useRouter()
</script>

<template>
  <div class="flex-1 min-h-0 overflow-y-auto pb-6">
    <section class="px-5 pt-4 text-center">
      <span class="text-4xl block mb-3">🤝</span>
      <h2 class="font-display text-2xl font-semibold text-[color:var(--color-tino-800)]">Cómo gana dinero Tino</h2>
      <p class="text-sm text-[color:var(--color-text-secondary)] mt-2 max-w-md mx-auto">
        La honestidad sobre el modelo de negocio es parte central de por qué confías en nosotros. Aquí está todo, sin letra chica.
      </p>
    </section>

    <section class="px-5 mt-5">
      <BaseCard variant="card" padding="md" class="bg-gradient-to-br from-tino-50 to-tino-100 border-2 border-[color:var(--color-tino-300)]">
        <div class="flex items-start gap-3">
          <span class="size-10 rounded-2xl bg-[color:var(--color-tino-700)] text-white grid place-items-center text-lg flex-shrink-0">🛡️</span>
          <div>
            <p class="text-sm font-semibold text-[color:var(--color-tino-800)]">Nuestro compromiso</p>
            <p class="text-[12px] text-[color:var(--color-tino-700)] mt-1 leading-relaxed">
              <strong>Nunca cobramos a las tiendas por aparecer arriba.</strong> El orden de las comparaciones lo decide nuestro algoritmo de mejor precio real, no el que más paga.
            </p>
          </div>
        </div>
      </BaseCard>
    </section>

    <section class="px-5 mt-6">
      <h3 class="text-[11px] uppercase tracking-wider font-bold text-[color:var(--color-text-muted)] mb-3 px-1">De dónde viene el dinero</h3>
      <div class="flex flex-col gap-2.5">
        <BaseCard padding="md">
          <div class="flex items-start gap-3">
            <span class="text-2xl">💸</span>
            <div>
              <p class="text-sm font-semibold text-[color:var(--color-text-primary)]">Comisión por compra (modelo principal)</p>
              <p class="text-[11px] text-[color:var(--color-text-secondary)] mt-1 leading-relaxed">
                Cuando compras en una tienda a través de Tino, esa tienda nos paga una pequeña comisión (~3-5%). <strong>Tú pagas lo mismo</strong> que si fueras directo. La comisión no afecta el orden en que te mostramos los productos.
              </p>
            </div>
          </div>
        </BaseCard>
        <BaseCard padding="md">
          <div class="flex items-start gap-3">
            <span class="text-2xl">✨</span>
            <div>
              <p class="text-sm font-semibold text-[color:var(--color-text-primary)]">Tino Premium (próximamente)</p>
              <p class="text-[11px] text-[color:var(--color-text-secondary)] mt-1 leading-relaxed">
                Funciones avanzadas (predicción de precios, asistente ilimitado, modo revendedor) por <strong class="text-[color:var(--color-sole-600)]">S/12 al mes</strong> o S/99 al año. Sin anuncios, sin trampas.
              </p>
            </div>
          </div>
        </BaseCard>
        <BaseCard padding="md">
          <div class="flex items-start gap-3">
            <span class="text-2xl">📊</span>
            <div>
              <p class="text-sm font-semibold text-[color:var(--color-text-primary)]">Insights agregados a marcas (V2)</p>
              <p class="text-[11px] text-[color:var(--color-text-secondary)] mt-1 leading-relaxed">
                Cuando esté disponible, venderemos a las marcas <strong>estadísticas agregadas y anónimas</strong> sobre tendencias de precio y demanda. Nunca datos personales tuyos.
              </p>
            </div>
          </div>
        </BaseCard>
      </div>
    </section>

    <section class="px-5 mt-6">
      <h3 class="text-[11px] uppercase tracking-wider font-bold text-[color:var(--color-text-muted)] mb-3 px-1">Lo que NUNCA hacemos</h3>
      <BaseCard variant="sunk" padding="md">
        <ul class="space-y-2.5 text-sm">
          <li class="flex items-start gap-2">
            <span class="text-[color:var(--color-semantic-negative)] font-bold">✕</span>
            <span class="text-[color:var(--color-text-primary)]">Vender tus datos personales a terceros</span>
          </li>
          <li class="flex items-start gap-2">
            <span class="text-[color:var(--color-semantic-negative)] font-bold">✕</span>
            <span class="text-[color:var(--color-text-primary)]">Cobrar a las tiendas por aparecer en los primeros resultados</span>
          </li>
          <li class="flex items-start gap-2">
            <span class="text-[color:var(--color-semantic-negative)] font-bold">✕</span>
            <span class="text-[color:var(--color-text-primary)]">Mostrarte "ofertas" infladas o crear urgencia falsa</span>
          </li>
          <li class="flex items-start gap-2">
            <span class="text-[color:var(--color-semantic-negative)] font-bold">✕</span>
            <span class="text-[color:var(--color-text-primary)]">Compartir información financiera sin tu consentimiento</span>
          </li>
        </ul>
      </BaseCard>
    </section>

    <section class="px-5 mt-6">
      <BaseCard variant="sunk" padding="md" class="text-center">
        <p class="text-sm text-[color:var(--color-text-primary)] font-display font-semibold">¿Más preguntas?</p>
        <p class="text-xs text-[color:var(--color-text-secondary)] mt-1">Escríbenos a <a href="mailto:hola@tino.pe" class="underline">hola@tino.pe</a></p>
        <BaseButton variant="soft" size="md" class="mt-3" @click="router.push('/privacidad')">
          Revisar mis permisos
        </BaseButton>
      </BaseCard>
    </section>
  </div>
</template>

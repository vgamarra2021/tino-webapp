<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useAlertsStore } from '@/stores/useAlertsStore'
import { useProductsStore } from '@/stores/useProductsStore'
import { STORE_MAP } from '@/data/stores'
import type { ChatMessage } from '@/types'
import BaseButton from '@/components/ui/BaseButton.vue'
import BaseChip from '@/components/ui/BaseChip.vue'

const alerts = useAlertsStore()
const router = useRouter()
const input = ref('')
const isTyping = ref(false)
const scroller = ref<HTMLElement | null>(null)

const messages = computed(() => alerts.chat)

const suggestions = [
  '¿Qué celular me conviene?',
  'Ayúdame con la lista del mes',
  '¿Cuándo es el próximo Cyber?',
  '¿Cómo ahorro en el súper?',
]

function scrollToBottom() {
  nextTick(() => {
    if (scroller.value) {
      scroller.value.scrollTop = scroller.value.scrollHeight
    }
  })
}

watch(messages, scrollToBottom, { deep: true })

function formatLine(line: string) {
  return line
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/✅/g, '<span class="text-[color:var(--color-semantic-positive)]">✅</span>')
    .replace(/💡/g, '<span class="text-[color:var(--color-sole-500)]">💡</span>')
}

function send() {
  const text = input.value.trim()
  if (!text) return
  const userMsg: ChatMessage = {
    id: 'u-' + Date.now(),
    role: 'user',
    content: text,
    timestamp: new Date().toISOString(),
  }
  alerts.pushChat(userMsg)
  input.value = ''
  scrollToBottom()
  isTyping.value = true

  setTimeout(() => {
    isTyping.value = false
    const reply = generateReply(text)
    alerts.pushChat(reply)
    scrollToBottom()
  }, 700 + Math.random() * 400)
}

function generateReply(text: string): ChatMessage {
  const lower = text.toLowerCase()
  if (lower.includes('celular') || lower.includes('cel') || lower.includes('móvil') || lower.includes('phone')) {
    return {
      id: 't-' + Date.now(),
      role: 'tino',
      timestamp: new Date().toISOString(),
      content:
        'Analizando opciones según tu presupuesto y compras anteriores:\n\n**Xiaomi Redmi Note 13 — S/999**\n📱 256 GB · Cámara 200 MP\n✅ Mercado Libre · ahorras S/220 vs retail\n\n**Samsung Galaxy A54 — S/1,499**\n📱 256 GB · AMOLED 120Hz\n✅ Falabella · 12x S/125 sin interés\n\n💡 **Mi consejo:** si puedes esperar 17 días a Cyber Wow, ambos bajan 8-12%. ¿Quieres que active la alerta?',
      productRefs: ['p-xiaomi-redmi-note-13', 'p-samsung-a54-256gb'],
      ctaLabel: 'Ver Xiaomi',
      ctaTo: '/producto/xiaomi-redmi-note-13-256gb',
    }
  }
  if (lower.includes('cyber') || lower.includes('campaña') || lower.includes('cuando')) {
    return {
      id: 't-' + Date.now(),
      role: 'tino',
      timestamp: new Date().toISOString(),
      content:
        'Estas son las próximas campañas que Tino detectó:\n\n🎯 **Cyber Oferta Tottus** — 1 jul (3 días)\nDescuento estimado 24% en súper\n\n🎯 **Días Mass** — 30 jun (mañana)\nDescuento estimado 18% en súper\n\n🎯 **Cyber Wow 2026** — 15 jul (17 días)\nLa más fuerte del año: 38% en tech y moda\n\n¿Quieres que te avise el día que empiecen?',
      ctaLabel: 'Ver calendario',
      ctaTo: '/campanas',
    }
  }
  if (lower.includes('lista') || lower.includes('mes') || lower.includes('súper') || lower.includes('super')) {
    return {
      id: 't-' + Date.now(),
      role: 'tino',
      timestamp: new Date().toISOString(),
      content:
        'Tu lista del mes tiene 4 productos. Reviso precios ahora:\n\n🟢 **Leche Gloria** — S/6.40 en Mass (estable)\n🟢 **Pan Bimbo** — S/9.50 en Tottus\n🟡 **Papel Suave** — S/22.90, espera 3 días (Mass baja 11%)\n🟢 **Vitamina C** — S/32.90 en MiFarma\n\n**Total estimado: S/91.10**\nVs si compraras en Plaza Vea todo: S/104.50\n**Ahorro: S/13.40 sin esfuerzo**',
      ctaLabel: 'Ir a mi lista',
      ctaTo: '/lista',
    }
  }
  if (lower.includes('ahorrar') || lower.includes('ahorro') || lower.includes('dinero')) {
    return {
      id: 't-' + Date.now(),
      role: 'tino',
      timestamp: new Date().toISOString(),
      content:
        'Este mes llevas **S/387 ahorrados** con Tino. Top 3 fuentes de ahorro:\n\n1. 🥇 **Esperaste** el JBL 6 días → S/10\n2. 🥈 **Detectamos oferta inflada** en Falabella y te cambiamos a Mercado Libre → S/220 (Xiaomi)\n3. 🥉 **Cambio a Mass** en arroz y aceite → S/8.50\n\n**Tip:** Podrías ahorrar S/80 más este mes si activas alertas de Cyber Oferta Tottus (3 días).',
      ctaLabel: 'Ver mi ahorro',
      ctaTo: '/ahorro',
    }
  }
  return {
    id: 't-' + Date.now(),
    role: 'tino',
    timestamp: new Date().toISOString(),
    content:
      'Interesante pregunta. Déjame revisar los datos...\n\n📊 Encontré 3 productos en tu lista que bajaron de precio esta semana. Te puedo armar un plan de compra para los próximos 7 días, optimizando:\n\n- ⏰ Cuándo comprar cada producto (considerando campañas)\n- 🏪 Dónde comprar cada uno (mejor precio real)\n- 💰 Cuánto ahorrarías vs comprar todo hoy\n\n¿Quieres que empiece?',
  }
}
</script>

<template>
  <div class="flex-1 min-h-0 flex flex-col">
    <header class="px-5 pt-4 pb-3 border-b border-[color:var(--color-border-soft)]">
      <div class="flex items-center gap-3">
        <div class="size-12 rounded-2xl bg-[color:var(--color-tino-700)] text-white grid place-items-center font-display font-semibold text-lg shadow-[var(--shadow-glow-tino)]">
          T
        </div>
        <div class="flex-1 min-w-0">
          <h2 class="font-display text-lg font-semibold text-[color:var(--color-text-primary)]">Tino</h2>
          <p class="text-xs text-[color:var(--color-text-secondary)] flex items-center gap-1.5">
            <span class="size-1.5 rounded-full bg-[color:var(--color-semantic-positive)] animate-pulse" />
            En línea · reviso 24 tiendas
          </p>
        </div>
        <BaseChip tone="tino" size="sm">IA</BaseChip>
      </div>
    </header>

    <div ref="scroller" class="flex-1 min-h-0 overflow-y-auto px-4 py-4">
      <div class="flex flex-col gap-3 max-w-2xl mx-auto">
        <div
          v-for="m in messages"
          :key="m.id"
          class="flex"
          :class="m.role === 'user' ? 'justify-end' : 'justify-start'"
        >
          <div
            v-if="m.role === 'tino'"
            class="max-w-[88%] bg-[color:var(--color-surface-card)] border border-[color:var(--color-border-soft)] rounded-2xl rounded-tl-sm p-3 shadow-[var(--shadow-xs)]"
          >
            <p class="text-sm text-[color:var(--color-text-primary)] whitespace-pre-line leading-relaxed">
              <template v-for="(line, i) in m.content.split('\n')" :key="i">
                <span v-html="formatLine(line)" /><br v-if="i < m.content.split('\n').length - 1" />
              </template>
            </p>
            <button
              v-if="m.ctaLabel && m.ctaTo"
              type="button"
              class="mt-2 text-xs font-semibold text-[color:var(--color-tino-700)] hover:underline"
              @click="router.push(m.ctaTo!)"
            >{{ m.ctaLabel }} →</button>
          </div>
          <div
            v-else
            class="max-w-[88%] bg-[color:var(--color-tino-700)] text-white rounded-2xl rounded-tr-sm p-3 shadow-[var(--shadow-sm)]"
          >
            <p class="text-sm whitespace-pre-line leading-relaxed">{{ m.content }}</p>
          </div>
        </div>

        <Transition name="tino-fade">
          <div v-if="isTyping" class="flex justify-start">
            <div class="bg-[color:var(--color-surface-card)] border border-[color:var(--color-border-soft)] rounded-2xl rounded-tl-sm p-3 flex items-center gap-1.5">
              <span class="size-1.5 rounded-full bg-[color:var(--color-tino-500)] animate-bounce" style="animation-delay: 0s" />
              <span class="size-1.5 rounded-full bg-[color:var(--color-tino-500)] animate-bounce" style="animation-delay: 0.15s" />
              <span class="size-1.5 rounded-full bg-[color:var(--color-tino-500)] animate-bounce" style="animation-delay: 0.3s" />
            </div>
          </div>
        </Transition>

        <div v-if="messages.length === 1" class="flex flex-col gap-1.5 mt-2">
          <p class="text-[11px] text-[color:var(--color-text-muted)] text-center mb-1">Prueba preguntarle:</p>
          <button
            v-for="s in suggestions"
            :key="s"
            type="button"
            class="text-left text-sm px-3 py-2 rounded-2xl bg-[color:var(--color-surface-card)] border border-[color:var(--color-border-soft)] hover:border-[color:var(--color-tino-300)] transition"
            @click="input = s; send()"
          >{{ s }}</button>
        </div>
      </div>
    </div>

    <footer class="border-t border-[color:var(--color-border-soft)] p-3 pb-safe bg-[color:var(--color-surface)]">
      <form class="flex items-end gap-2 max-w-2xl mx-auto" @submit.prevent="send">
        <textarea
          v-model="input"
          rows="1"
          placeholder="Pregúntale algo a Tino..."
          class="flex-1 resize-none max-h-32 px-4 py-2.5 bg-[color:var(--color-surface-card)] border border-[color:var(--color-border-soft)] rounded-2xl text-sm text-[color:var(--color-text-primary)] placeholder:text-[color:var(--color-text-muted)] focus:outline-none focus:border-[color:var(--color-tino-400)] focus:ring-2 focus:ring-[color:var(--color-tino-100)] transition"
          @keydown.enter.exact.prevent="send"
        />
        <BaseButton
          type="submit"
          variant="primary"
          size="md"
          icon-only
          :disabled="!input.trim()"
          aria-label="Enviar"
        >
          <svg viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
            <path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>
          </svg>
        </BaseButton>
      </form>
    </footer>
  </div>
</template>

<style scoped>
.tino-fade-enter-active, .tino-fade-leave-active { transition: opacity 200ms; }
.tino-fade-enter-from, .tino-fade-leave-to { opacity: 0; }
</style>

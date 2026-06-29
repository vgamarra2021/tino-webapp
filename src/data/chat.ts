import type { ChatMessage } from '@/types'

export const SEED_CHAT: ChatMessage[] = [
  {
    id: 'c-1',
    role: 'tino',
    timestamp: '2026-06-28T09:00:00Z',
    content:
      '¡Hola Carla! Soy Tino, tu aliado de compras con IA 👋\n\nEstoy revisando 24 tiendas y 312 ofertas para ti. ¿En qué te ayudo hoy?',
  },
  {
    id: 'c-2',
    role: 'user',
    timestamp: '2026-06-28T09:01:10Z',
    content: 'Quiero comprar un celular bueno pero no muy caro, ¿qué me recomiendas?',
  },
  {
    id: 'c-3',
    role: 'tino',
    timestamp: '2026-06-28T09:01:14Z',
    content:
      'Buena pregunta. Basado en tu historial y presupuesto, te sugiero 2 caminos:\n\n**Opción A — Gama media (S/999):**\n📱 Xiaomi Redmi Note 13 — S/999 en Mercado Libre, 22% menos que retail.\n\n**Opción B — Gama media premium (S/1,499):**\n📱 Samsung Galaxy A54 — S/1,499 con 12 cuotas de S/125. Stock estable.\n\n⚠️ Si esperas **17 días a Cyber Wow**, podrías ahorrar S/200 en el A54 o S/120 en el Redmi.\n\n¿Quieres que te avise cuando bajen?',
    productRefs: ['p-xiaomi-redmi-note-13', 'p-samsung-a54-256gb'],
    ctaLabel: 'Ver Xiaomi',
    ctaTo: '/producto/xiaomi-redmi-note-13-256gb',
  },
]

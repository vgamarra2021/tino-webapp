import type { OnboardingStep } from '@/types'

export const ONBOARDING_STEPS: OnboardingStep[] = [
  {
    id: 'ob-1',
    eyebrow: 'Bienvenida',
    title: 'Compra con tino, no con apuro',
    description:
      'Soy tu aliado neutral con IA. Te digo qué comprar, dónde y cuándo para que nunca pagues de más.',
    illustration: 'compass',
  },
  {
    id: 'ob-2',
    eyebrow: 'Tu información, tus reglas',
    title: 'Tus datos son tuyos',
    description:
      'No vendo ni comparto tus datos. Tú decides qué compartes y cuándo. Cumplo la Ley 29733 de Perú.',
    illustration: 'shield',
  },
  {
    id: 'ob-3',
    eyebrow: 'Solo si tú quieres',
    title: 'Comparo 24 tiendas en tiempo real',
    description:
      'Plaza Vea, Tottus, Falabella, Ripley, Mercado Libre, InkaFarma, MiFarma, Rappi y más. Yo te aviso quién tiene el mejor precio hoy.',
    illustration: 'pulse',
  },
  {
    id: 'ob-4',
    eyebrow: 'Adivina qué',
    title: 'Te ahorro tiempo y dinero real',
    description:
      'En promedio los usuarios de Tino ahorran S/387 al mes. Y solo gastan 2 minutos al día en comprar bien.',
    illustration: 'savings',
  },
]

import type { AISuggestion } from '@/types'

export const AI_SUGGESTIONS: AISuggestion[] = [
  {
    id: 'ai-1',
    productId: 'p-iphone-15-128gb',
    kind: 'wait',
    title: 'Espera 17 días para comprar el iPhone 15',
    reason:
      'Cyber Wow (15 jul) históricamente baja este modelo entre 8-12%. Podrías ahorrar S/380 vs el precio actual.',
    impact: 380,
    confidence: 84,
    deadline: '2026-07-15',
  },
  {
    id: 'ai-2',
    productId: 'p-fideos-donvittorio-500g',
    kind: 'wait',
    title: 'Fideos Don Vittorio bajará pronto',
    reason:
      'Tottus activa Cyber Oferta el 1 de julio. Tu presupuesto de S/4.50/lleva 5 días, aguanta 3 más.',
    impact: 0.71,
    confidence: 76,
    deadline: '2026-07-01',
  },
  {
    id: 'ai-3',
    productId: 'p-panadol-ultra-20tab',
    kind: 'buy',
    title: 'Compra Panadol ahora',
    reason:
      'MiFarma tiene el mejor precio del último mes (S/18.50). No hay campaña cercana y el stock es estable.',
    impact: 0,
    confidence: 88,
  },
  {
    id: 'ai-4',
    productId: 'p-aceite-primor-1l',
    kind: 'switch-store',
    title: 'Cámbiate a Mass para el aceite',
    reason:
      'Plaza Vea te muestra "30% descuento" pero su precio base subió 22%. Mass está S/3.20 más barato al natural.',
    impact: 3.2,
    confidence: 91,
  },
  {
    id: 'ai-5',
    productId: 'p-rev-aceite-caja-12',
    kind: 'wholesale',
    title: 'Tu margen en aceite podría ser S/162',
    reason:
      'Con 3 cajas de 12 und, tu costo es S/486. Si vendes a S/13.5 c/u, ganas S/162. Tino verificó demanda en tu zona.',
    impact: 162,
    confidence: 78,
  },
  {
    id: 'ai-6',
    productId: 'p-jbl-tune-510bt',
    kind: 'bundle',
    title: 'Bundle: audífonos + cargador',
    reason:
      'Si compras JBL Tune + cable USB-C en Mercado Libre, Rappi te regala el envío. Ahorras S/14.90.',
    impact: 14.9,
    confidence: 72,
  },
]

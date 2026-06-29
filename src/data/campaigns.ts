import type { Campaign } from '@/types'

export const CAMPAIGNS: Campaign[] = [
  {
    id: 'c-1',
    name: 'Cyber Oferta Tottus',
    startsAt: '2026-07-01',
    endsAt: '2026-07-07',
    storeIds: ['tottus'],
    category: 'super',
    predictedDiscount: 24,
    blurb: 'Históricamente 24% en súper. Tino verificó los 12 productos más vendidos.',
  },
  {
    id: 'c-2',
    name: 'Cyber Wow 2026',
    startsAt: '2026-07-15',
    endsAt: '2026-07-21',
    storeIds: ['mercadolibre', 'falabella', 'ripley', 'plazavea', 'tottus'],
    category: 'all',
    predictedDiscount: 38,
    blurb: 'La campaña más fuerte del año. Tecnología, moda y electro. Activa alertas ya.',
  },
  {
    id: 'c-3',
    name: 'Días Mass',
    startsAt: '2026-06-30',
    endsAt: '2026-07-04',
    storeIds: ['mass'],
    category: 'super',
    predictedDiscount: 18,
    blurb: 'Súper de descuentos en Mass. Tino recomienda: arroz, aceite y detergente.',
  },
  {
    id: 'c-4',
    name: 'MiFarma Wellness',
    startsAt: '2026-07-08',
    endsAt: '2026-07-14',
    storeIds: ['mifarma'],
    category: 'farmacia',
    predictedDiscount: 22,
    blurb: 'Vitaminas, analgésicos y cuidado personal. Cupones en app.',
  },
]

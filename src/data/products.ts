import type { Product, PricePoint, ProductOffer } from '@/types'
import { STORES } from './stores'

/* -----------------------------------------------------------------
   Helpers
   ----------------------------------------------------------------- */

const today = new Date('2026-06-28T00:00:00Z')
const DAY = 86_400_000

function isoDate(d: Date): string {
  return d.toISOString().slice(0, 10)
}

function shiftDate(daysAgo: number): Date {
  return new Date(today.getTime() - daysAgo * DAY)
}

function buildHistory(
  base: number,
  pattern: 'flat' | 'campaign' | 'volatile' | 'rising' | 'fake-offer-cycle',
  seed: number,
): PricePoint[] {
  const points: PricePoint[] = []
  const len = 60
  let p = base
  const seededRand = (i: number) => {
    const x = Math.sin(seed * 9301 + i * 49297) * 233280
    return x - Math.floor(x)
  }

  for (let i = len - 1; i >= 0; i--) {
    const day = shiftDate(i)
    const date = isoDate(day)

    if (pattern === 'flat') {
      const wiggle = (seededRand(i) - 0.5) * 0.03 * base
      p = base + wiggle
    } else if (pattern === 'campaign') {
      // Big drop ~20 days ago, gradual recovery, fake offer spike on day 3
      const distFromCampaign = Math.abs(i - 40)
      const campaignBoost = Math.max(0, 1 - distFromCampaign / 12)
      const fakeOffer = i === 4 ? base * 0.18 : 0
      p = base * (1 - 0.12 * campaignBoost) + fakeOffer
    } else if (pattern === 'volatile') {
      const r = seededRand(i) - 0.5
      p = base * (1 + r * 0.12)
    } else if (pattern === 'rising') {
      // Slowly rising, big drop about to come
      const distFromNow = i
      p = base * (1 + (60 - distFromNow) * 0.005) * (1 + (seededRand(i) - 0.5) * 0.02)
    } else if (pattern === 'fake-offer-cycle') {
      // Stable with a sharp spike ~4 days ago (the "fake offer" trick)
      const wiggle = (seededRand(i) - 0.5) * 0.04 * base
      const spike = i <= 5 ? base * 0.18 : 0
      p = base + wiggle + spike
    }

    points.push({ date, price: Math.round(p * 100) / 100 })
  }
  return points
}

function buildOffers(
  base: number,
  storeIds: string[],
  spread: number,
  fakeOfferStore?: string,
  cheapStore?: string,
): ProductOffer[] {
  const offers: ProductOffer[] = []
  storeIds.forEach((storeId, idx) => {
    const store = STORES.find((s) => s.id === storeId)
    if (!store) return

    // Determine price variance per store
    const isCheap = cheapStore === storeId
    const isFake = fakeOfferStore === storeId

    let price: number
    let originalPrice: number | undefined
    if (isCheap) {
      price = base * (1 - spread * 0.5)
    } else if (isFake) {
      // Inflated: original "was" price is way above base, but the "discounted" price
      // is still 8-12% above the natural base — looks like a deal, but isn't.
      originalPrice = base * 1.25
      price = base * 1.10
    } else {
      // Other stores have small variances
      const variance = (idx - storeIds.length / 2) * 0.03
      price = base * (1 + variance * spread)
    }

    const shipping =
      store.type === 'super' || store.type === 'farmacia' || store.type === 'delivery'
        ? idx === 0
          ? 0
          : 6.9
        : idx === 0
          ? 0
          : 14.9

    const stock: ProductOffer['stock'] =
      idx === 2 ? 'low' : idx === 4 ? 'out' : 'available'

    const cuotas =
      store.acceptsCuotas && price > 200
        ? { count: 12, amount: Math.round(price / 12) }
        : null

    const verified = !isFake && store.rating >= 4.0
    const inflated = isFake

    offers.push({
      storeId,
      price: Math.round(price * 100) / 100,
      originalPrice: originalPrice ? Math.round(originalPrice * 100) / 100 : undefined,
      shipping,
      stock,
      deliveryDays: store.deliveryDays,
      cuotas,
      isVerified: verified,
      isInflated: inflated,
      url: store.url,
      rating: store.rating - idx * 0.05,
      reviews: 1200 - idx * 180,
    })
  })

  return offers
}

/* -----------------------------------------------------------------
   Products (peruanos reales)
   ----------------------------------------------------------------- */

interface ProductSeed {
  id: string
  slug: string
  name: string
  brand: string
  category: Product['category']
  unit: string
  emoji: string
  description: string
  tags: string[]
  basePrice: number
  pattern: 'flat' | 'campaign' | 'volatile' | 'rising' | 'fake-offer-cycle'
  storeIds: string[]
  spread: number
  fakeOfferStore?: string
  cheapStore?: string
  rating: number
  reviewCount: number
  trust: number
  isHighlight?: boolean
  semantic?: Product['semantic']
  semanticReason?: string
  semanticConfidence?: number
  inflationFlag?: boolean
  wholesale?: Product['wholesale']
}

const SEEDS: ProductSeed[] = [
  // SUPER
  {
    id: 'p-arroz-costeno-5kg',
    slug: 'arroz-extra-costeo-5kg',
    name: 'Arroz Extra Costeño',
    brand: 'Costeño',
    category: 'super',
    unit: 'Bolsa 5 kg',
    emoji: '🍚',
    description: 'Arroz extra de calidad, grano largo. Sello de la marca más vendida del Perú.',
    tags: ['canasta', 'siempre'],
    basePrice: 27.9,
    pattern: 'flat',
    storeIds: ['plazavea', 'tottus', 'mass', 'rappi', 'mercadolibre'],
    spread: 0.06,
    cheapStore: 'mass',
    rating: 4.8,
    reviewCount: 2340,
    trust: 96,
    isHighlight: true,
    semantic: 'comprar',
    semanticReason: 'Tottus bajó 8% hace 3 días y el resto de tiendas ya lo igualó. Buen momento para comprar la bolsa de 5 kg.',
    semanticConfidence: 84,
  },
  {
    id: 'p-aceite-primor-1l',
    slug: 'aceite-primor-1l',
    name: 'Aceite Vegetal Primor',
    brand: 'Primor',
    category: 'super',
    unit: 'Botella 1 L',
    emoji: '🫒',
    description: 'Aceite vegetal premium, ideal para freír y aderezar.',
    tags: ['canasta', 'oferta-semanal'],
    basePrice: 14.5,
    pattern: 'fake-offer-cycle',
    storeIds: ['plazavea', 'tottus', 'mass', 'rappi'],
    spread: 0.08,
    fakeOfferStore: 'plazavea',
    cheapStore: 'mass',
    rating: 4.7,
    reviewCount: 1820,
    trust: 92,
    semantic: 'dudar',
    semanticReason: 'Detectamos que Plaza Vea subió el precio S/3.0 la semana pasada y ahora ofrece "30% de descuento" — vuelve casi al precio real.',
    semanticConfidence: 78,
    inflationFlag: true,
  },
  {
    id: 'p-leche-gloria-uht',
    slug: 'leche-gloria-uht-azul-1l',
    name: 'Leche Gloria UHT Azul',
    brand: 'Gloria',
    category: 'super',
    unit: 'Caja 1 L',
    emoji: '🥛',
    description: 'Leche UHT entera, larga duración, sabor clásico del Perú.',
    tags: ['canasta', 'siempre'],
    basePrice: 6.9,
    pattern: 'flat',
    storeIds: ['plazavea', 'tottus', 'mass', 'rappi', 'mercadolibre'],
    spread: 0.04,
    cheapStore: 'mass',
    rating: 4.9,
    reviewCount: 4520,
    trust: 97,
    isHighlight: true,
    semantic: 'comprar',
    semanticReason: 'Mass mantiene S/6.40 desde hace 12 días. Sin señales de subida próxima.',
    semanticConfidence: 88,
  },
  {
    id: 'p-fideos-donvittorio-500g',
    slug: 'fideos-don-vittorio-spaghetti-500g',
    name: 'Fideos Don Vittorio Spaghetti',
    brand: 'Don Vittorio',
    category: 'super',
    unit: 'Paquete 500 g',
    emoji: '🍝',
    description: 'Spaghetti premium, cocción al dente en 9 minutos.',
    tags: ['canasta', 'oferta-semanal'],
    basePrice: 4.5,
    pattern: 'campaign',
    storeIds: ['plazavea', 'tottus', 'mass', 'rappi'],
    spread: 0.05,
    cheapStore: 'tottus',
    rating: 4.8,
    reviewCount: 1240,
    trust: 95,
    semantic: 'esperar',
    semanticReason: 'Estimamos que vuelva a S/3.79 (su mínimo) en ~5 días, antes de Cyber Oferta Tottus.',
    semanticConfidence: 72,
  },
  {
    id: 'p-azucar-bella-vista-1kg',
    slug: 'azucar-bella-vista-1kg',
    name: 'Azúcar Rubia Bella Vista',
    brand: 'Bella Vista',
    category: 'super',
    unit: 'Bolsa 1 kg',
    emoji: '🍬',
    description: 'Azúcar rubia de caña, ideal para repostería y bebidas.',
    tags: ['canasta'],
    basePrice: 5.2,
    pattern: 'flat',
    storeIds: ['plazavea', 'tottus', 'mass', 'rappi'],
    spread: 0.05,
    cheapStore: 'plazavea',
    rating: 4.6,
    reviewCount: 980,
    trust: 90,
    semantic: 'comprar',
    semanticReason: 'Plaza Vea tiene el mejor precio estable desde hace 2 semanas.',
    semanticConfidence: 81,
  },
  {
    id: 'p-atun-florida-170g',
    slug: 'atun-florida-aceite-170g',
    name: 'Atún Florida en Aceite',
    brand: 'Florida',
    category: 'super',
    unit: 'Lata 170 g',
    emoji: '🐟',
    description: 'Atún en aceite vegetal, alto en proteína, listo para servir.',
    tags: ['canasta', 'oferta-semanal'],
    basePrice: 7.9,
    pattern: 'volatile',
    storeIds: ['plazavea', 'tottus', 'mass', 'mercadolibre'],
    spread: 0.07,
    cheapStore: 'tottus',
    rating: 4.7,
    reviewCount: 3200,
    trust: 93,
    semantic: 'dudar',
    semanticReason: 'El precio oscila bastante entre tiendas. Hoy Tottus está barato pero mañana puede igualar.',
    semanticConfidence: 65,
  },
  {
    id: 'p-detergente-ace-1kg',
    slug: 'detergente-ace-1kg',
    name: 'Detergente Ace Polvo',
    brand: 'Ace',
    category: 'super',
    unit: 'Bolsa 1 kg',
    emoji: '🧼',
    description: 'Detergente en polvo concentrado, elimina manchas difíciles.',
    tags: ['canasta'],
    basePrice: 13.9,
    pattern: 'campaign',
    storeIds: ['plazavea', 'tottus', 'mass', 'rappi'],
    spread: 0.08,
    cheapStore: 'plazavea',
    rating: 4.5,
    reviewCount: 1500,
    trust: 88,
    semantic: 'comprar',
    semanticReason: 'Plaza Vea tiene 18% menos que el promedio del último mes.',
    semanticConfidence: 79,
  },
  {
    id: 'p-huevos-la-calera-12u',
    slug: 'huevos-la-calera-rojos-12u',
    name: 'Huevos La Calera Rojos',
    brand: 'La Calera',
    category: 'super',
    unit: 'Pack 12 un',
    emoji: '🥚',
    description: 'Huevos rojos grandes, bandeja de 12 unidades.',
    tags: ['canasta', 'siempre'],
    basePrice: 11.9,
    pattern: 'rising',
    storeIds: ['plazavea', 'tottus', 'mass'],
    spread: 0.04,
    cheapStore: 'mass',
    rating: 4.8,
    reviewCount: 720,
    trust: 94,
    semantic: 'comprar',
    semanticReason: 'Mass mantiene el precio mientras el resto subió S/0.80 en los últimos 7 días.',
    semanticConfidence: 86,
  },
  {
    id: 'p-pan-bimbo-integral-680g',
    slug: 'pan-bimbo-integral-680g',
    name: 'Pan Bimbo Integral',
    brand: 'Bimbo',
    category: 'super',
    unit: 'Bolsa 680 g',
    emoji: '🍞',
    description: 'Pan de molde integral, fuente de fibra, ideal para desayunos.',
    tags: ['canasta', 'siempre'],
    basePrice: 9.5,
    pattern: 'flat',
    storeIds: ['plazavea', 'tottus', 'mass', 'rappi'],
    spread: 0.05,
    cheapStore: 'tottus',
    rating: 4.6,
    reviewCount: 1100,
    trust: 91,
    semantic: 'comprar',
    semanticReason: 'Tottus está S/0.80 más barato y Rappi cobra delivery gratis sobre S/30.',
    semanticConfidence: 75,
  },
  {
    id: 'p-papel-suave-12u',
    slug: 'papel-higienico-suave-12-rollos',
    name: 'Papel Higiénico Suave',
    brand: 'Suave',
    category: 'super',
    unit: 'Pack 12 rollos',
    emoji: '🧻',
    description: 'Papel higiénico doble hoja, pack familiar de 12 rollos.',
    tags: ['canasta', 'oferta-semanal'],
    basePrice: 22.9,
    pattern: 'campaign',
    storeIds: ['plazavea', 'tottus', 'mass', 'rappi'],
    spread: 0.07,
    cheapStore: 'plazavea',
    rating: 4.7,
    reviewCount: 2890,
    trust: 92,
    semantic: 'esperar',
    semanticReason: 'Mass bajó 11% la semana pasada y la próxima campaña podría ser mejor.',
    semanticConfidence: 68,
  },

  // FARMACIA
  {
    id: 'p-panadol-ultra-20tab',
    slug: 'panadol-ultra-20-tabletas',
    name: 'Panadol Ultra',
    brand: 'GSK',
    category: 'farmacia',
    unit: 'Caja 20 tab',
    emoji: '💊',
    description: 'Analgésico y antipirético de acción rápida.',
    tags: ['salud', 'siempre'],
    basePrice: 18.5,
    pattern: 'flat',
    storeIds: ['inkafarma', 'mifarma', 'rappi'],
    spread: 0.05,
    cheapStore: 'mifarma',
    rating: 4.9,
    reviewCount: 5600,
    trust: 97,
    isHighlight: true,
    semantic: 'comprar',
    semanticReason: 'MiFarma mantiene el precio desde hace 21 días. InkaFarma tiene delivery gratis hoy.',
    semanticConfidence: 82,
  },
  {
    id: 'p-vitamina-c-redoxon',
    slug: 'vitamina-c-redoxon-efervescente',
    name: 'Vitamina C Redoxon',
    brand: 'Redoxon',
    category: 'farmacia',
    unit: 'Tubo 20 tab',
    emoji: '🍊',
    description: 'Vitamina C efervescente, refuerzo diario del sistema inmune.',
    tags: ['salud', 'inmunidad'],
    basePrice: 32.9,
    pattern: 'flat',
    storeIds: ['inkafarma', 'mifarma', 'rappi'],
    spread: 0.04,
    cheapStore: 'mifarma',
    rating: 4.8,
    reviewCount: 1820,
    trust: 95,
    semantic: 'comprar',
    semanticReason: 'MiFarma S/1.50 más barato. No hay campañas cercanas en farmacia.',
    semanticConfidence: 80,
  },
  {
    id: 'p-mascarillas-n95',
    slug: 'mascarillas-n95-pack-10',
    name: 'Mascarillas N95 Pack 10',
    brand: '3M',
    category: 'farmacia',
    unit: 'Pack 10 un',
    emoji: '😷',
    description: 'Mascarillas N95 certificadas, máxima protección.',
    tags: ['salud', 'proteccion'],
    basePrice: 28.0,
    pattern: 'campaign',
    storeIds: ['inkafarma', 'mifarma', 'rappi', 'mercadolibre'],
    spread: 0.12,
    cheapStore: 'mifarma',
    rating: 4.7,
    reviewCount: 980,
    trust: 89,
    semantic: 'dudar',
    semanticReason: 'Mercado Libre tiene el precio más bajo pero su stock es de terceros (riesgo de falsificación).',
    semanticConfidence: 70,
  },

  // TECNOLOGÍA
  {
    id: 'p-iphone-15-128gb',
    slug: 'iphone-15-128gb-negro',
    name: 'iPhone 15 128GB',
    brand: 'Apple',
    category: 'tecnologia',
    unit: '128 GB · Negro',
    emoji: '📱',
    description: 'iPhone 15 con Dynamic Island, cámara de 48 MP y USB-C.',
    tags: ['gama-alta', 'apple'],
    basePrice: 3799,
    pattern: 'volatile',
    storeIds: ['mercadolibre', 'falabella', 'ripley', 'rappi'],
    spread: 0.05,
    cheapStore: 'mercadolibre',
    rating: 4.9,
    reviewCount: 1240,
    trust: 96,
    isHighlight: true,
    semantic: 'esperar',
    semanticReason: 'Históricamente baja entre 8-12% en Cyber Wow (julio). El precio actual está 6% sobre el promedio de 60 días.',
    semanticConfidence: 81,
  },
  {
    id: 'p-samsung-a54-256gb',
    slug: 'samsung-galaxy-a54-256gb',
    name: 'Samsung Galaxy A54 256GB',
    brand: 'Samsung',
    category: 'tecnologia',
    unit: '256 GB · Negro',
    emoji: '📱',
    description: 'Gama media premium con cámara triple y pantalla AMOLED 120 Hz.',
    tags: ['gama-media', 'oferta-semanal'],
    basePrice: 1499,
    pattern: 'campaign',
    storeIds: ['mercadolibre', 'falabella', 'ripley', 'rappi'],
    spread: 0.08,
    cheapStore: 'mercadolibre',
    rating: 4.6,
    reviewCount: 870,
    trust: 90,
    semantic: 'comprar',
    semanticReason: 'Mercado Libre con vendedor full tiene el mejor precio (S/120 menos que retail). Stock estable.',
    semanticConfidence: 79,
  },
  {
    id: 'p-xiaomi-redmi-note-13',
    slug: 'xiaomi-redmi-note-13-256gb',
    name: 'Xiaomi Redmi Note 13 256GB',
    brand: 'Xiaomi',
    category: 'tecnologia',
    unit: '256 GB · Azul',
    emoji: '📱',
    description: 'Cámara de 200 MP, carga rápida 67W, AMOLED 120Hz.',
    tags: ['gama-media', 'oferta-semanal'],
    basePrice: 999,
    pattern: 'fake-offer-cycle',
    storeIds: ['mercadolibre', 'falabella', 'ripley'],
    spread: 0.1,
    fakeOfferStore: 'falabella',
    cheapStore: 'mercadolibre',
    rating: 4.7,
    reviewCount: 1620,
    trust: 88,
    semantic: 'dudar',
    semanticReason: '⚠️ Falabella ofrece "S/300 de descuento" pero subió el precio base S/340 la semana pasada. Mercado Libre está S/220 más barato sin truco.',
    semanticConfidence: 91,
    inflationFlag: true,
  },
  {
    id: 'p-airpods-pro-2',
    slug: 'apple-airpods-pro-2-usb-c',
    name: 'Apple AirPods Pro 2 (USB-C)',
    brand: 'Apple',
    category: 'tecnologia',
    unit: 'USB-C · MagSafe',
    emoji: '🎧',
    description: 'Audio espacial personalizado, cancelación activa de ruido.',
    tags: ['apple', 'gama-alta'],
    basePrice: 949,
    pattern: 'volatile',
    storeIds: ['mercadolibre', 'falabella', 'ripley'],
    spread: 0.06,
    cheapStore: 'mercadolibre',
    rating: 4.8,
    reviewCount: 980,
    trust: 94,
    semantic: 'comprar',
    semanticReason: 'Mercado Libre Apple Premium es la mejor opción hoy: precio bajo + garantía oficial.',
    semanticConfidence: 76,
  },
  {
    id: 'p-jbl-tune-510bt',
    slug: 'jbl-tune-510bt',
    name: 'JBL Tune 510BT',
    brand: 'JBL',
    category: 'tecnologia',
    unit: 'On-ear · Negro',
    emoji: '🎧',
    description: 'Audífonos inalámbricos on-ear, 40 horas de batería.',
    tags: ['audio', 'oferta-semanal'],
    basePrice: 199,
    pattern: 'flat',
    storeIds: ['mercadolibre', 'falabella', 'ripley', 'rappi'],
    spread: 0.05,
    cheapStore: 'mercadolibre',
    rating: 4.6,
    reviewCount: 3200,
    trust: 90,
    semantic: 'comprar',
    semanticReason: 'Mercado Libre mantiene S/189 hace 14 días. Estable.',
    semanticConfidence: 85,
  },

  // MODA
  {
    id: 'p-adidas-galaxy-6',
    slug: 'adidas-galaxy-6-hombre',
    name: 'Adidas Galaxy 6',
    brand: 'Adidas',
    category: 'moda',
    unit: 'Talla 42 · Negro',
    emoji: '👟',
    description: 'Zapatillas deportivas cómodas para running diario.',
    tags: ['deporte', 'oferta-semanal'],
    basePrice: 279,
    pattern: 'campaign',
    storeIds: ['mercadolibre', 'falabella', 'ripley'],
    spread: 0.07,
    cheapStore: 'mercadolibre',
    rating: 4.5,
    reviewCount: 480,
    trust: 88,
    semantic: 'dudar',
    semanticReason: 'Ripley tiene "40% de descuento" pero el precio base subió 25% en los últimos 30 días. Cuidado.',
    semanticConfidence: 84,
    inflationFlag: true,
  },
  {
    id: 'p-polo-ucal-id-001',
    slug: 'polo-algodon-pack-3',
    name: 'Pack 3 Polos Algodón',
    brand: 'Basement',
    category: 'moda',
    unit: 'Pack 3 un',
    emoji: '👕',
    description: 'Polos básicos de algodón, pack de 3 colores surtidos.',
    tags: ['oferta-semanal'],
    basePrice: 89,
    pattern: 'flat',
    storeIds: ['mercadolibre', 'gamarra-mayorista', 'ripley'],
    spread: 0.05,
    cheapStore: 'gamarra-mayorista',
    rating: 4.3,
    reviewCount: 220,
    trust: 82,
    semantic: 'comprar',
    semanticReason: 'Gamarra mayorista S/65 es 27% más barato que retail, mismo estilo básico.',
    semanticConfidence: 73,
  },

  // HOGAR
  {
    id: 'p-licuadora-oster-600w',
    slug: 'licuadora-oster-blstkaprb-600w',
    name: 'Licuadora Oster Reversible 600W',
    brand: 'Oster',
    category: 'hogar',
    unit: '600W · 1.25 L',
    emoji: '🥤',
    description: 'Licuadora con motor reversible, vaso de vidrio.',
    tags: ['cocina'],
    basePrice: 249,
    pattern: 'campaign',
    storeIds: ['mercadolibre', 'falabella', 'ripley', 'plazavea'],
    spread: 0.08,
    cheapStore: 'mercadolibre',
    rating: 4.6,
    reviewCount: 920,
    trust: 89,
    semantic: 'comprar',
    semanticReason: 'Mercado Libre S/40 menos que retail, mismo SKU Oster. Tino verificó 28 vendedores.',
    semanticConfidence: 87,
  },
  {
    id: 'p-sabanas-king-600h',
    slug: 'sabanas-king-600h-3-piezas',
    name: 'Sábanas King 600 hilos',
    brand: 'Spring Air',
    category: 'hogar',
    unit: 'King · 3 piezas',
    emoji: '🛏️',
    description: 'Juego de sábanas 600 hilos, 100% algodón.',
    tags: ['dormitorio'],
    basePrice: 199,
    pattern: 'flat',
    storeIds: ['mercadolibre', 'falabella', 'ripley', 'plazavea'],
    spread: 0.06,
    cheapStore: 'mercadolibre',
    rating: 4.4,
    reviewCount: 340,
    trust: 85,
    semantic: 'comprar',
    semanticReason: 'Mercado Libre S/30 menos que retail, mismo SKU Spring Air.',
    semanticConfidence: 80,
  },

  // ELECTRO
  {
    id: 'p-refrigeradora-mabe-360l',
    slug: 'refrigeradora-mabe-rmm360fwceu-360l',
    name: 'Refrigeradora Mabe 360L',
    brand: 'Mabe',
    category: 'electro',
    unit: '360 L · No Frost',
    emoji: '🧊',
    description: 'Refrigeradora No Frost, eficiencia energética A.',
    tags: ['linea-blanca', 'cocina'],
    basePrice: 1899,
    pattern: 'campaign',
    storeIds: ['mercadolibre', 'falabella', 'ripley'],
    spread: 0.06,
    cheapStore: 'falabella',
    rating: 4.5,
    reviewCount: 280,
    trust: 90,
    semantic: 'esperar',
    semanticReason: 'Históricamente baja 12-15% en Cyber Wow. Hoy está solo 2% bajo el promedio.',
    semanticConfidence: 75,
  },
  {
    id: 'p-microondas-panasonic-1.2',
    slug: 'microondas-panasonic-1-2cu-ft',
    name: 'Microondas Panasonic 1.2 cu ft',
    brand: 'Panasonic',
    category: 'electro',
    unit: '1.2 cu ft',
    emoji: '🍿',
    description: 'Microondas con grill, 10 niveles de potencia.',
    tags: ['linea-blanca', 'cocina'],
    basePrice: 449,
    pattern: 'volatile',
    storeIds: ['mercadolibre', 'falabella', 'ripley', 'plazavea'],
    spread: 0.07,
    cheapStore: 'falabella',
    rating: 4.4,
    reviewCount: 410,
    trust: 87,
    semantic: 'comprar',
    semanticReason: 'Falabella está S/60 menos que Ripley. Stock estable.',
    semanticConfidence: 78,
  },

  // REVENDER (mayorista)
  {
    id: 'p-rev-aceite-caja-12',
    slug: 'mayorista-aceite-primor-caja-12',
    name: 'Aceite Primor · Caja 12 und',
    brand: 'Primor',
    category: 'revender',
    unit: 'Caja 12 × 1 L',
    emoji: '📦',
    description: 'Caja cerrada de 12 unidades, precio mayorista.',
    tags: ['mayorista', 'revender'],
    basePrice: 162,
    pattern: 'flat',
    storeIds: ['plazavea-mayorista', 'gamarra-mayorista'],
    spread: 0.04,
    cheapStore: 'plazavea-mayorista',
    rating: 4.7,
    reviewCount: 90,
    trust: 92,
    semantic: 'comprar',
    semanticReason: 'Precio mayorista estable, margen 18% vs unidad suelta. Tino calculó tu ganancia.',
    semanticConfidence: 88,
    wholesale: { bulkUnit: 'Caja 12', minUnits: 3, marginPct: 18 },
  },
  {
    id: 'p-rev-detergente-bolsa-20',
    slug: 'mayorista-detergente-ace-bolsa-20',
    name: 'Detergente Ace · Pack 20 und',
    brand: 'Ace',
    category: 'revender',
    unit: 'Pack 20 × 1 kg',
    emoji: '📦',
    description: 'Pack cerrado 20 unidades, ideal para bodegas.',
    tags: ['mayorista', 'revender'],
    basePrice: 248,
    pattern: 'flat',
    storeIds: ['plazavea-mayorista', 'gamarra-mayorista'],
    spread: 0.05,
    cheapStore: 'plazavea-mayorista',
    rating: 4.5,
    reviewCount: 56,
    trust: 89,
    semantic: 'comprar',
    semanticReason: 'Margen 22% vs unidad. S/15 más barato que la competencia.',
    semanticConfidence: 84,
    wholesale: { bulkUnit: 'Pack 20', minUnits: 2, marginPct: 22 },
  },
]

/* -----------------------------------------------------------------
   Build final products
   ----------------------------------------------------------------- */

function buildProduct(seed: ProductSeed): Product {
  const history = buildHistory(seed.basePrice, seed.pattern, seed.id.length)
  const offers = buildOffers(
    seed.basePrice,
    seed.storeIds,
    seed.spread,
    seed.fakeOfferStore,
    seed.cheapStore,
  )
  const bestOffer = offers.reduce((min, o) => (o.price + o.shipping < min.price + min.shipping ? o : min), offers[0])
  const worstOffer = offers.reduce(
    (max, o) => (o.price + o.shipping > max.price + max.shipping ? o : max),
    offers[0],
  )
  const trend = history.length >= 14
    ? history[history.length - 1].price < history[history.length - 14].price * 0.97
      ? 'down'
      : history[history.length - 1].price > history[history.length - 14].price * 1.03
        ? 'up'
        : 'flat'
    : 'flat'

  const semantic: Product['semantic'] =
    seed.semantic ??
    (trend === 'down' ? 'comprar' : trend === 'up' ? 'esperar' : 'dudar')

  return {
    id: seed.id,
    slug: seed.slug,
    name: seed.name,
    brand: seed.brand,
    category: seed.category,
    unit: seed.unit,
    image: '',
    imageFallback: seed.emoji,
    description: seed.description,
    tags: seed.tags,
    bestPrice: bestOffer.price,
    worstPrice: worstOffer.price,
    offerCount: offers.length,
    history,
    offers,
    rating: seed.rating,
    reviewCount: seed.reviewCount,
    trust: seed.trust,
    isHighlight: seed.isHighlight,
    semantic,
    semanticReason: seed.semanticReason ?? '',
    semanticConfidence: seed.semanticConfidence ?? 70,
    trend,
    inflationFlag: seed.inflationFlag,
    wholesale: seed.wholesale,
  }
}

export const PRODUCTS: Product[] = SEEDS.map(buildProduct)

export const PRODUCT_MAP = PRODUCTS.reduce<Record<string, Product>>(
  (acc, p) => ((acc[p.id] = p), acc),
  {},
)

export const PRODUCT_BY_SLUG: Record<string, Product> = PRODUCTS.reduce<Record<string, Product>>(
  (acc, p) => ((acc[p.slug] = p), acc),
  {},
)

/* -----------------------------------------------------------------
   Lookups
   ----------------------------------------------------------------- */

export function getProductById(id: string): Product | undefined {
  return PRODUCT_MAP[id]
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCT_BY_SLUG[slug]
}

export function getProductsByCategory(category: Product['category']): Product[] {
  return PRODUCTS.filter((p) => p.category === category)
}

export function getHighlights(): Product[] {
  return PRODUCTS.filter((p) => p.isHighlight)
}

export function getInflationAlerts(): Product[] {
  return PRODUCTS.filter((p) => p.inflationFlag)
}

export function searchProducts(query: string): Product[] {
  const q = query.trim().toLowerCase()
  if (!q) return []
  return PRODUCTS.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.tags.some((t) => t.toLowerCase().includes(q)),
  ).slice(0, 30)
}

export function getTrending(limit = 5): Product[] {
  return [...PRODUCTS].sort((a, b) => b.semanticConfidence - a.semanticConfidence).slice(0, limit)
}

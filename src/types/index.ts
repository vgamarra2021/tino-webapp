// =============================================================
// Tino · Domain types
// =============================================================

export type Category =
  | 'super'
  | 'farmacia'
  | 'tecnologia'
  | 'moda'
  | 'hogar'
  | 'electro'
  | 'revender'

export interface CategoryDef {
  id: Category
  label: string
  emoji: string
  hue: string
  blurb: string
}

export interface Store {
  id: string
  name: string
  shortName: string
  type: 'marketplace' | 'retail' | 'super' | 'farmacia' | 'delivery' | 'mayorista'
  rating: number
  deliveryDays: number
  acceptsYape: boolean
  acceptsCuotas: boolean
  color: string
  logoSeed: string
  url: string
}

export interface PricePoint {
  date: string
  price: number
}

export interface PriceHistory {
  productId: string
  storeId: string
  history: PricePoint[]
}

export type Semaphore = 'comprar' | 'esperar' | 'dudar' | 'campana'

export interface ProductOffer {
  storeId: string
  price: number
  originalPrice?: number
  shipping: number
  stock: 'available' | 'low' | 'out'
  deliveryDays: number
  cuotas?: { count: number; amount: number } | null
  isVerified: boolean
  isInflated?: boolean
  url: string
  rating?: number
  reviews?: number
}

export interface Product {
  id: string
  slug: string
  name: string
  brand: string
  category: Category
  unit: string
  image: string
  imageFallback: string
  description: string
  tags: string[]
  bestPrice: number
  worstPrice: number
  offerCount: number
  history: PricePoint[]
  offers: ProductOffer[]
  rating: number
  reviewCount: number
  trust: number
  isHighlight?: boolean
  // AI-derived signals
  semantic: Semaphore
  semanticReason: string
  semanticConfidence: number // 0..100
  trend: 'down' | 'up' | 'flat'
  inflationFlag?: boolean
  // Wholesaler specifics
  wholesale?: {
    bulkUnit: string
    minUnits: number
    marginPct: number
  }
}

export interface CartItem {
  productId: string
  qty: number
  unit: string
}

export interface BudgetCategory {
  id: string
  label: string
  category: Category | 'ahorro' | 'otros'
  limit: number
  spent: number
  emoji: string
  color: string
}

export interface Purchase {
  id: string
  productId: string
  productName: string
  storeId: string
  storeName: string
  qty: number
  unit: string
  price: number
  total: number
  date: string
  savedVsMarket: number
  category: Category
  verdict: 'smart' | 'neutral' | 'impulse'
  badge?: string
}

export type AlertKind =
  | 'price-drop'
  | 'fake-offer'
  | 'budget-warning'
  | 'restock'
  | 'campaign'
  | 'tip'
  | 'wholesale'

export interface Alert {
  id: string
  kind: AlertKind
  title: string
  body: string
  date: string
  productId?: string
  storeId?: string
  unread: boolean
  impact: number
  cta?: { label: string; to: string }
}

export interface TrustPref {
  shareHistory: boolean
  shareBudget: boolean
  shareLocation: boolean
  analytics: boolean
  personalization: boolean
}

export interface UserPersona {
  name: string
  initials: string
  district: string
  city: string
  memberSince: string
  level: 'novato' | 'ahorrador' | 'tino-pro' | 'tino-master'
  levelProgress: number
  nextLevelSavings: number
  trustScore: number
  totalSaved: number
  monthSaved: number
  decisionsHelped: number
  offersVerified: number
  preferences: TrustPref
  goals: { id: string; label: string; amount: number; saved: number; emoji: string }[]
}

export interface OnboardingStep {
  id: string
  eyebrow: string
  title: string
  description: string
  illustration: 'compass' | 'shield' | 'pulse' | 'savings' | 'wholesaler'
}

export interface AISuggestion {
  id: string
  productId: string
  kind: 'wait' | 'buy' | 'switch-store' | 'bundle' | 'wholesale'
  title: string
  reason: string
  impact: number
  confidence: number
  deadline?: string
}

export interface ChatMessage {
  id: string
  role: 'user' | 'tino' | 'system'
  content: string
  timestamp: string
  productRefs?: string[]
  ctaLabel?: string
  ctaTo?: string
}

export interface Campaign {
  id: string
  name: string
  startsAt: string
  endsAt: string
  storeIds: string[]
  category: Category | 'all'
  predictedDiscount: number
  blurb: string
}

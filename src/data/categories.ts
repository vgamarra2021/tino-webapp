import type { CategoryDef, Category } from '@/types'

export const CATEGORIES: CategoryDef[] = [
  { id: 'super',      label: 'Supermercado',  emoji: '🛒', hue: 'from-sole-200 to-sole-400',   blurb: 'Canasta, ofertas y delivery' },
  { id: 'farmacia',   label: 'Farmacia',      emoji: '💊', hue: 'from-tino-200 to-tino-400',  blurb: 'Salud, urgencia y reposición' },
  { id: 'tecnologia', label: 'Tecnología',    emoji: '📱', hue: 'from-cream-200 to-cream-400', blurb: 'Gadgets, celulares y audio' },
  { id: 'electro',    label: 'Electro',       emoji: '🔌', hue: 'from-sole-100 to-sole-300',  blurb: 'Línea blanca y eficiencia' },
  { id: 'hogar',      label: 'Hogar',         emoji: '🛋️', hue: 'from-tino-100 to-tino-300',  blurb: 'Cocina, textil y orden' },
  { id: 'moda',       label: 'Moda',          emoji: '👟', hue: 'from-cream-300 to-cream-500', blurb: 'Calzado, ropa y accesorios' },
  { id: 'revender',   label: 'Reventa',       emoji: '📦', hue: 'from-sole-200 to-tino-300',  blurb: 'Compra mayorista para tu negocio' },
]

export const CATEGORY_MAP = CATEGORIES.reduce<Record<Category, CategoryDef>>(
  (acc, c) => ((acc[c.id] = c), acc),
  {} as Record<Category, CategoryDef>,
)

import type { BudgetCategory, UserPersona } from '@/types'

export const BUDGET: BudgetCategory[] = [
  { id: 'b-super',      label: 'Supermercado',  category: 'super',      limit: 950,  spent: 642,  emoji: '🛒', color: 'sole' },
  { id: 'b-farmacia',   label: 'Farmacia',      category: 'farmacia',   limit: 150,  spent: 84,   emoji: '💊', color: 'tino' },
  { id: 'b-tecnologia', label: 'Tecnología',    category: 'tecnologia', limit: 600,  spent: 240,  emoji: '📱', color: 'cream' },
  { id: 'b-moda',       label: 'Moda',          category: 'moda',       limit: 200,  spent: 159,  emoji: '👟', color: 'cream' },
  { id: 'b-hogar',      label: 'Hogar',         category: 'hogar',      limit: 250,  spent: 95,   emoji: '🛋️', color: 'tino' },
  { id: 'b-revender',   label: 'Reventa',       category: 'revender',   limit: 800,  spent: 320,  emoji: '📦', color: 'sole' },
  { id: 'b-ahorro',     label: 'Ahorro Tino',   category: 'ahorro',     limit: 300,  spent: 0,    emoji: '✨', color: 'tino' },
  { id: 'b-otros',      label: 'Otros',         category: 'otros',      limit: 150,  spent: 47,   emoji: '🎁', color: 'cream' },
]

export const USER_PERSONA: UserPersona = {
  name: 'Carla M.',
  initials: 'CM',
  district: 'Los Olivos',
  city: 'Lima',
  memberSince: 'Marzo 2026',
  level: 'ahorrador',
  levelProgress: 64,
  nextLevelSavings: 200,
  trustScore: 92,
  totalSaved: 1248.5,
  monthSaved: 387.2,
  decisionsHelped: 47,
  offersVerified: 312,
  preferences: {
    shareHistory: true,
    shareBudget: true,
    shareLocation: false,
    analytics: true,
    personalization: true,
  },
  goals: [
    { id: 'g1', label: 'Vacaciones de julio',  amount: 1500, saved: 870,  emoji: '🏖️' },
    { id: 'g2', label: 'Nuevo celular',        amount: 2500, saved: 1450, emoji: '📱' },
    { id: 'g3', label: 'Fondo de emergencia',  amount: 5000, saved: 3120, emoji: '🛟' },
  ],
}

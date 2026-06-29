import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import type { TrustPref } from '@/types'
import { USER_PERSONA, BUDGET } from '@/data/budget'
import { PURCHASES } from '@/data/purchases'

const STORAGE_KEY = 'tino.user.v1'

interface PersistedState {
  hasOnboarded: boolean
  preferences: TrustPref
  savingsGoal: number
  persona: typeof USER_PERSONA
}

function loadPersisted(): PersistedState | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    return JSON.parse(raw) as PersistedState
  } catch {
    return null
  }
}

function persist(state: PersistedState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // ignore
  }
}

export const useUserStore = defineStore('user', () => {
  const persisted = loadPersisted()

  const hasOnboarded = ref(persisted?.hasOnboarded ?? false)
  const persona = ref(persisted?.persona ?? USER_PERSONA)
  const preferences = ref<TrustPref>(
    persisted?.preferences ?? USER_PERSONA.preferences,
  )
  const purchases = ref(PURCHASES)
  const budget = ref(BUDGET)
  const savingsGoal = ref(persisted?.savingsGoal ?? 400)

  const totalLimit = computed(() => budget.value.reduce((a, b) => a + b.limit, 0))
  const totalSpent = computed(() => budget.value.reduce((a, b) => a + b.spent, 0))
  const totalRemaining = computed(() => totalLimit.value - totalSpent.value)
  const monthProgress = computed(() => Math.min(100, (totalSpent.value / totalLimit.value) * 100))

  const monthSaved = computed(() =>
    purchases.value.reduce((a, p) => a + p.savedVsMarket, 0),
  )

  const smartPurchases = computed(() =>
    purchases.value.filter((p) => p.verdict === 'smart').length,
  )
  const impulsePurchases = computed(() =>
    purchases.value.filter((p) => p.verdict === 'impulse').length,
  )

  function completeOnboarding() {
    hasOnboarded.value = true
    persistAll()
  }

  function setPreference<K extends keyof TrustPref>(key: K, value: TrustPref[K]) {
    preferences.value[key] = value
    persistAll()
  }

  function addPurchase(p: typeof PURCHASES[number]) {
    purchases.value = [p, ...purchases.value]
    persistAll()
  }

  function setBudgetSpent(categoryId: string, amount: number) {
    const item = budget.value.find((b) => b.id === categoryId)
    if (item) {
      item.spent = amount
    }
  }

  function addBudgetSpent(categoryId: string, amount: number) {
    const item = budget.value.find((b) => b.id === categoryId)
    if (item) {
      item.spent = Math.max(0, item.spent + amount)
    }
  }

  function setSavingsGoal(amount: number) {
    savingsGoal.value = amount
    persistAll()
  }

  function reset() {
    hasOnboarded.value = false
    preferences.value = USER_PERSONA.preferences
    persona.value = USER_PERSONA
    purchases.value = PURCHASES
    budget.value = BUDGET
    savingsGoal.value = 400
    try {
      localStorage.removeItem(STORAGE_KEY)
    } catch {
      // ignore
    }
  }

  function persistAll() {
    persist({
      hasOnboarded: hasOnboarded.value,
      preferences: preferences.value,
      savingsGoal: savingsGoal.value,
      persona: persona.value,
    })
  }

  return {
    hasOnboarded,
    persona,
    preferences,
    purchases,
    budget,
    savingsGoal,
    totalLimit,
    totalSpent,
    totalRemaining,
    monthProgress,
    monthSaved,
    smartPurchases,
    impulsePurchases,
    completeOnboarding,
    setPreference,
    addPurchase,
    setBudgetSpent,
    addBudgetSpent,
    setSavingsGoal,
    reset,
  }
})

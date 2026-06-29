import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import type { CartItem, Product } from '@/types'

export const useCartStore = defineStore('cart', () => {
  const items = ref<CartItem[]>([
    { productId: 'p-leche-gloria-uht', qty: 4, unit: 'Caja 1 L' },
    { productId: 'p-pan-bimbo-integral-680g', qty: 2, unit: 'Bolsa 680 g' },
    { productId: 'p-papel-suave-12u', qty: 1, unit: 'Pack 12 rollos' },
    { productId: 'p-vitamina-c-redoxon', qty: 1, unit: 'Tubo 20 tab' },
  ])

  const lastPurchase = ref<{
    product: Product
    storeId: string
    saved: number
  } | null>(null)

  const totalItems = computed(() => items.value.reduce((a, i) => a + i.qty, 0))

  function addItem(item: CartItem) {
    const existing = items.value.find((i) => i.productId === item.productId)
    if (existing) {
      existing.qty += item.qty
    } else {
      items.value.push(item)
    }
  }

  function removeItem(productId: string) {
    items.value = items.value.filter((i) => i.productId !== productId)
  }

  function updateQty(productId: string, qty: number) {
    const it = items.value.find((i) => i.productId === productId)
    if (it) it.qty = Math.max(0, qty)
    items.value = items.value.filter((i) => i.qty > 0)
  }

  function clear() {
    items.value = []
  }

  function setLastPurchase(payload: { product: Product; storeId: string; saved: number }) {
    lastPurchase.value = payload
  }

  function dismissLastPurchase() {
    lastPurchase.value = null
  }

  return {
    items,
    lastPurchase,
    totalItems,
    addItem,
    removeItem,
    updateQty,
    clear,
    setLastPurchase,
    dismissLastPurchase,
  }
})

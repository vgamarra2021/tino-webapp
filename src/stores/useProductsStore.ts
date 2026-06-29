import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { PRODUCTS, PRODUCT_MAP, getProductById, searchProducts, getProductsByCategory, getHighlights, getTrending, getInflationAlerts } from '@/data/products'
import type { Product, Category } from '@/types'

export const useProductsStore = defineStore('products', () => {
  const all = ref<Product[]>(PRODUCTS)
  const followedIds = ref<Set<string>>(new Set(['p-iphone-15-128gb', 'p-arroz-costeno-5kg']))
  const query = ref('')
  const selectedCategory = ref<Category | 'all'>('all')

  const map = computed<Record<string, Product>>(() => {
    const out: Record<string, Product> = {}
    for (const p of all.value) out[p.id] = p
    return out
  })

  const filtered = computed(() => {
    let list = all.value
    if (selectedCategory.value !== 'all') {
      list = list.filter((p) => p.category === selectedCategory.value)
    }
    if (query.value.trim()) {
      const q = query.value.trim().toLowerCase()
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q)),
      )
    }
    return list
  })

  const followed = computed(() =>
    Array.from(followedIds.value)
      .map((id) => map.value[id])
      .filter(Boolean),
  )

  const highlights = computed(() => getHighlights())
  const trending = computed(() => getTrending(6))
  const inflationAlerts = computed(() => getInflationAlerts())

  function getById(id: string) {
    return map.value[id] ?? getProductById(id)
  }

  function getBySlug(slug: string) {
    return all.value.find((p) => p.slug === slug)
  }

  function getByCategory(cat: Category) {
    return getProductsByCategory(cat)
  }

  function search(q: string) {
    return searchProducts(q)
  }

  function toggleFollow(id: string) {
    if (followedIds.value.has(id)) followedIds.value.delete(id)
    else followedIds.value.add(id)
    followedIds.value = new Set(followedIds.value) // trigger reactivity
  }

  function setQuery(q: string) {
    query.value = q
  }

  function setCategory(c: Category | 'all') {
    selectedCategory.value = c
  }

  return {
    all,
    map,
    filtered,
    followed,
    highlights,
    trending,
    inflationAlerts,
    followedIds,
    query,
    selectedCategory,
    getById,
    getBySlug,
    getByCategory,
    search,
    toggleFollow,
    setQuery,
    setCategory,
  }
})

import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'
import { useUserStore } from '@/stores/useUserStore'
import { useThemeStore } from '@/stores/useThemeStore'

const routes: RouteRecordRaw[] = [
  {
    path: '/onboarding',
    name: 'onboarding',
    component: () => import('@/views/OnboardingView.vue'),
    meta: { layout: 'plain', title: 'Bienvenida' },
  },
  {
    path: '/',
    name: 'home',
    component: () => import('@/views/HomeView.vue'),
    meta: { layout: 'app', title: 'Tino · Inicio' },
  },
  {
    path: '/buscar',
    name: 'search',
    component: () => import('@/views/SearchView.vue'),
    meta: { layout: 'app', title: 'Buscar y comparar' },
  },
  {
    path: '/producto/:slug',
    name: 'product',
    component: () => import('@/views/ProductDetailView.vue'),
    meta: { layout: 'app', title: 'Detalle del producto' },
  },
  {
    path: '/comprar',
    name: 'cart',
    component: () => import('@/views/CartConfirmView.vue'),
    meta: { layout: 'app', title: 'Confirmar compra' },
  },
  {
    path: '/lista',
    name: 'shopping-list',
    component: () => import('@/views/ShoppingListView.vue'),
    meta: { layout: 'app', title: 'Tu lista de compras' },
  },
  {
    path: '/ahorro',
    name: 'savings',
    component: () => import('@/views/SavingsView.vue'),
    meta: { layout: 'app', title: 'Mi ahorro' },
  },
  {
    path: '/presupuesto',
    name: 'budget',
    component: () => import('@/views/BudgetView.vue'),
    meta: { layout: 'app', title: 'Presupuesto del hogar' },
  },
  {
    path: '/asistente',
    name: 'assistant',
    component: () => import('@/views/AssistantView.vue'),
    meta: { layout: 'app', title: 'Habla con Tino' },
  },
  {
    path: '/alertas',
    name: 'alerts',
    component: () => import('@/views/AlertsView.vue'),
    meta: { layout: 'app', title: 'Tus alertas' },
  },
  {
    path: '/yo',
    name: 'profile',
    component: () => import('@/views/ProfileView.vue'),
    meta: { layout: 'app', title: 'Tu perfil' },
  },
  {
    path: '/privacidad',
    name: 'privacy',
    component: () => import('@/views/PrivacyView.vue'),
    meta: { layout: 'app', title: 'Privacidad y datos' },
  },
  {
    path: '/confianza',
    name: 'trust',
    component: () => import('@/views/TrustView.vue'),
    meta: { layout: 'app', title: 'Cómo gana dinero Tino' },
  },
  {
    path: '/asesor',
    name: 'highvalue',
    component: () => import('@/views/HighValueView.vue'),
    meta: { layout: 'app', title: 'Asesor de compra de alto valor' },
  },
  {
    path: '/revender',
    name: 'wholesaler',
    component: () => import('@/views/WholesalerView.vue'),
    meta: { layout: 'app', title: 'Modo revendedor' },
  },
  {
    path: '/post-compra',
    name: 'post-purchase',
    component: () => import('@/views/PostPurchaseView.vue'),
    meta: { layout: 'app', title: '¿Pagué bien?' },
  },
  {
    path: '/campanas',
    name: 'campaigns',
    component: () => import('@/views/CampaignsView.vue'),
    meta: { layout: 'app', title: 'Próximas campañas' },
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/',
  },
]

export const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  },
})

router.beforeEach((to) => {
  const user = useUserStore()
  if (!user.hasOnboarded && to.name !== 'onboarding') {
    return { name: 'onboarding' }
  }
  if (user.hasOnboarded && to.name === 'onboarding') {
    return { name: 'home' }
  }
  if (typeof document !== 'undefined') {
    document.title = to.meta.title ? `${to.meta.title} · Tino` : 'Tino · Compra con tino'
  }
})

router.afterEach(() => {
  useThemeStore().apply()
})

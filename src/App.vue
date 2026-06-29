<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import TopBar from '@/components/layout/TopBar.vue'
import BottomNav from '@/components/layout/BottomNav.vue'
import { useUserStore } from '@/stores/useUserStore'
import { useAlertsStore } from '@/stores/useAlertsStore'

const route = useRoute()
const user = useUserStore()
const alerts = useAlertsStore()

const layout = computed(() => route.meta.layout ?? 'app')
const pageTitle = computed(() => (route.meta.title as string | undefined) ?? 'Tino')
</script>

<template>
  <main class="tino-app-bg min-h-screen">
    <div class="tino-frame flex flex-col">
      <TopBar v-if="layout === 'app'" :title="pageTitle" />

      <router-view v-slot="{ Component, route: r }">
        <transition name="tino-page" mode="out-in">
          <component :is="Component" :key="r.fullPath" />
        </transition>
      </router-view>

      <BottomNav v-if="layout === 'app' && user.hasOnboarded" :unread="alerts.unreadCount" />
    </div>
  </main>
</template>

<style>
.tino-app-bg {
  background:
    radial-gradient(1200px 600px at 10% -10%, rgba(255, 194, 147, 0.25), transparent 60%),
    radial-gradient(900px 600px at 110% 20%, rgba(116, 182, 171, 0.18), transparent 60%),
    radial-gradient(900px 600px at 50% 110%, rgba(248, 126, 62, 0.10), transparent 60%),
    var(--color-surface);
}

.tino-page-enter-active,
.tino-page-leave-active {
  transition: opacity 240ms var(--ease-tino), transform 320ms var(--ease-tino);
}
.tino-page-enter-from {
  opacity: 0;
  transform: translateY(8px);
}
.tino-page-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}
</style>

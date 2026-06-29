<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/useUserStore'
import { ONBOARDING_STEPS } from '@/data/onboarding'
import AppWordmark from '@/components/brand/AppWordmark.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import OnboardingIllustration from '@/components/brand/OnboardingIllustration.vue'

const router = useRouter()
const user = useUserStore()

const stepIndex = ref(0)
const total = ONBOARDING_STEPS.length
const current = computed(() => ONBOARDING_STEPS[stepIndex.value])
const isLast = computed(() => stepIndex.value === total - 1)

function next() {
  if (isLast.value) {
    user.completeOnboarding()
    router.replace({ name: 'home' })
  } else {
    stepIndex.value++
  }
}

function skip() {
  user.completeOnboarding()
  router.replace({ name: 'home' })
}
</script>

<template>
  <section class="flex-1 min-h-0 flex flex-col">
    <!-- Top: brand mark + skip -->
    <header class="flex items-center justify-between px-5 pt-6">
      <AppWordmark :height="22" />
      <button
        v-if="!isLast"
        type="button"
        class="text-xs font-semibold text-[color:var(--color-text-muted)] hover:text-[color:var(--color-text-secondary)] transition"
        @click="skip"
      >Saltar</button>
    </header>

    <!-- Body: illustration + text -->
    <div class="flex-1 flex flex-col px-6 pt-6 pb-8 overflow-hidden">
      <div class="flex-1 flex flex-col items-center justify-center min-h-0">
        <Transition name="tino-step" mode="out-in">
          <div :key="current.id" class="w-full flex flex-col items-center text-center max-w-md">
            <OnboardingIllustration :type="current.illustration" class="w-full max-w-[280px] mb-6" />
            <span class="text-[11px] font-bold uppercase tracking-[0.18em] text-[color:var(--color-sole-600)]">
              {{ current.eyebrow }}
            </span>
            <h1 class="mt-2 font-display text-[32px] leading-[1.05] font-semibold text-[color:var(--color-tino-800)] text-balance">
              {{ current.title }}
            </h1>
            <p class="mt-3 text-[15px] text-[color:var(--color-text-secondary)] leading-relaxed max-w-xs text-pretty">
              {{ current.description }}
            </p>
          </div>
        </Transition>
      </div>

      <!-- Dots + actions -->
      <div class="flex flex-col items-center gap-6 pt-4">
        <div class="flex items-center gap-1.5">
          <span
            v-for="(_, i) in ONBOARDING_STEPS"
            :key="i"
            :class="[
              'h-1.5 rounded-full transition-all',
              i === stepIndex ? 'w-8 bg-[color:var(--color-tino-700)]' : 'w-1.5 bg-[color:var(--color-border-strong)]',
            ]"
          />
        </div>
        <BaseButton size="lg" full-width @click="next">
          {{ isLast ? 'Empezar' : 'Continuar' }}
          <template #trailing>
            <svg viewBox="0 0 24 24" class="size-4" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </template>
        </BaseButton>
      </div>
    </div>
  </section>
</template>

<style scoped>
.tino-step-enter-active,
.tino-step-leave-active {
  transition: opacity 280ms var(--ease-tino), transform 320ms var(--ease-tino);
}
.tino-step-enter-from { opacity: 0; transform: translateY(10px); }
.tino-step-leave-to { opacity: 0; transform: translateY(-10px); }
</style>

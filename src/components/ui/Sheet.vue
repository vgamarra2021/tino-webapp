<script setup lang="ts">
import { onMounted, onBeforeUnmount } from 'vue'
import { useScrollLock } from '@vueuse/core'

const props = withDefaults(
  defineProps<{
    open: boolean
    title?: string
    height?: 'sm' | 'md' | 'lg' | 'auto'
    closeOnBackdrop?: boolean
  }>(),
  {
    height: 'md',
    closeOnBackdrop: true,
  },
)

const emit = defineEmits<{ (e: 'update:open', value: boolean): void }>()

const locked = useScrollLock(typeof document !== 'undefined' ? document.body : null)

function close() {
  emit('update:open', false)
}

function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape' && props.open) close()
}

onMounted(() => {
  document.addEventListener('keydown', onKey)
})
onBeforeUnmount(() => {
  document.removeEventListener('keydown', onKey)
  locked.value = false
})
</script>

<template>
  <Teleport to="body">
    <Transition name="tino-sheet">
      <div
        v-if="open"
        class="fixed inset-0 z-50 flex items-end sm:items-center sm:justify-center"
        role="dialog"
        aria-modal="true"
      >
        <button
          type="button"
          class="absolute inset-0 bg-[color:var(--color-tino-900)]/40 backdrop-blur-sm"
          :aria-label="title ?? 'Cerrar'"
          @click="closeOnBackdrop && close()"
        />
        <div
          :class="[
            'relative w-full sm:max-w-[420px] sm:mx-4 bg-[color:var(--color-surface-card)] shadow-[var(--shadow-xl)] rounded-t-[32px] sm:rounded-[28px] flex flex-col max-h-[92vh] overflow-hidden',
            height === 'sm' ? 'sm:max-h-[60vh]' : '',
            height === 'md' ? 'sm:max-h-[78vh]' : '',
            height === 'lg' ? 'sm:max-h-[92vh]' : '',
          ]"
        >
          <div class="flex justify-center pt-2.5 pb-1 sm:hidden">
            <span class="block h-1.5 w-12 rounded-full bg-[color:var(--color-border-strong)]" />
          </div>
          <header v-if="title" class="px-5 pt-2 pb-3 flex items-center justify-between">
            <h2 class="font-display text-xl font-semibold text-[color:var(--color-text-primary)]">{{ title }}</h2>
            <button
              type="button"
              class="size-9 rounded-full grid place-items-center text-[color:var(--color-text-muted)] hover:bg-[color:var(--color-surface-sunk)] transition"
              aria-label="Cerrar"
              @click="close"
            >
              <svg viewBox="0 0 24 24" class="size-4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
            </button>
          </header>
          <div class="flex-1 min-h-0 overflow-y-auto pb-safe">
            <slot />
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.tino-sheet-enter-active,
.tino-sheet-leave-active {
  transition: opacity 240ms var(--ease-tino);
}
.tino-sheet-enter-active > div:last-child,
.tino-sheet-leave-active > div:last-child {
  transition: transform 360ms var(--ease-tino);
}
.tino-sheet-enter-from { opacity: 0; }
.tino-sheet-leave-to { opacity: 0; }
.tino-sheet-enter-from > div:last-child { transform: translateY(100%); }
.tino-sheet-leave-to > div:last-child { transform: translateY(100%); }
</style>

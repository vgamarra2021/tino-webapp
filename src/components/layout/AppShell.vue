<script setup lang="ts">
// AppShell is the mobile-first frame wrapper.
// Tailwind's container + max-width give us a phone-shaped viewport on desktop.
</script>

<template>
  <div class="flex-1 min-h-0 flex flex-col">
    <slot />
  </div>
</template>

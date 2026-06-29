<script setup lang="ts">
defineProps<{ type: 'compass' | 'shield' | 'pulse' | 'savings' | 'wholesaler' }>()
</script>

<template>
  <svg viewBox="0 0 280 200" xmlns="http://www.w3.org/2000/svg" class="w-full" role="img" aria-hidden="true">
    <defs>
      <linearGradient id="og-1" x1="0" y1="0" x2="280" y2="200" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="var(--color-sole-100)" />
        <stop offset="1" stop-color="var(--color-sole-200)" />
      </linearGradient>
      <linearGradient id="og-2" x1="0" y1="0" x2="280" y2="200" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="var(--color-tino-100)" />
        <stop offset="1" stop-color="var(--color-tino-200)" />
      </linearGradient>
      <linearGradient id="og-3" x1="0" y1="0" x2="0" y2="200" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="var(--color-cream-100)" />
        <stop offset="1" stop-color="var(--color-cream-200)" />
      </linearGradient>
    </defs>

    <!-- BG circle -->
    <circle cx="140" cy="100" r="80" fill="url(#og-1)" />
    <circle cx="140" cy="100" r="80" fill="url(#og-1)" opacity="0.5" transform="scale(0.78) translate(40 30)" />

    <!-- COMPILED PER TYPE -->
    <g v-if="type === 'compass'">
      <!-- Compass -->
      <g transform="translate(140 100)">
        <circle r="58" fill="var(--color-tino-700)" />
        <circle r="50" fill="var(--color-tino-600)" />
        <circle r="40" fill="none" stroke="rgba(255,255,255,0.2)" stroke-width="1" />
        <path d="M0 -50 L8 0 L0 50 L-8 0 Z" fill="var(--color-cream-100)" />
        <path d="M0 -50 L0 50" stroke="var(--color-tino-700)" stroke-width="0.8" />
        <circle r="6" fill="var(--color-sole-500)" />
        <circle r="2.5" fill="var(--color-tino-700)" />
        <!-- N/S/E/W marks -->
        <text y="-44" text-anchor="middle" font-size="8" font-weight="700" fill="rgba(255,255,255,0.5)" font-family="monospace">N</text>
      </g>
      <!-- Floating product icons -->
      <g transform="translate(56 50)">
        <rect width="36" height="36" rx="10" fill="white" />
        <text x="18" y="24" text-anchor="middle" font-size="18">🍚</text>
      </g>
      <g transform="translate(190 60)">
        <rect width="36" height="36" rx="10" fill="white" />
        <text x="18" y="24" text-anchor="middle" font-size="18">📱</text>
      </g>
      <g transform="translate(60 138)">
        <rect width="36" height="36" rx="10" fill="white" />
        <text x="18" y="24" text-anchor="middle" font-size="18">💊</text>
      </g>
      <g transform="translate(186 144)">
        <rect width="36" height="36" rx="10" fill="white" />
        <text x="18" y="24" text-anchor="middle" font-size="18">👟</text>
      </g>
    </g>

    <g v-else-if="type === 'shield'">
      <!-- Shield with check -->
      <g transform="translate(140 100)">
        <path
          d="M0 -60 L48 -42 L48 8 C48 38 24 60 0 70 C-24 60 -48 38 -48 8 L-48 -42 Z"
          fill="var(--color-tino-700)"
        />
        <path
          d="M0 -54 L42 -38 L42 6 C42 32 22 52 0 60 C-22 52 -42 32 -42 6 L-42 -38 Z"
          fill="var(--color-tino-600)"
        />
        <path d="M-18 4 L-4 18 L22 -10" stroke="var(--color-cream-100)" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round" />
      </g>
      <!-- Data points floating -->
      <circle cx="60" cy="58" r="6" fill="var(--color-sole-400)" />
      <circle cx="220" cy="64" r="5" fill="var(--color-sole-300)" />
      <circle cx="44" cy="138" r="4" fill="var(--color-tino-300)" />
      <circle cx="232" cy="142" r="6" fill="var(--color-sole-400)" />
      <path d="M60 58 L92 80" stroke="var(--color-sole-300)" stroke-width="1.5" stroke-dasharray="3 3" />
      <path d="M220 64 L188 80" stroke="var(--color-sole-300)" stroke-width="1.5" stroke-dasharray="3 3" />
    </g>

    <g v-else-if="type === 'pulse'">
      <!-- Live price tracking -->
      <g transform="translate(50 60)">
        <rect width="180" height="80" rx="14" fill="white" />
        <text x="14" y="24" font-size="9" font-weight="700" fill="var(--color-tino-700)" font-family="monospace">PLAZA VEA</text>
        <text x="14" y="44" font-size="14" font-weight="700" fill="var(--color-tino-800)" font-family="monospace">S/ 27.90</text>
        <text x="14" y="62" font-size="9" fill="var(--color-semantic-positive)" font-weight="600" font-family="monospace">↓ 8% vs semana pasada</text>
        <circle cx="160" cy="20" r="4" fill="var(--color-semantic-positive)">
          <animate attributeName="opacity" values="0.4;1;0.4" dur="2s" repeatCount="indefinite" />
        </circle>
      </g>
      <g transform="translate(36 116)" opacity="0.85">
        <rect width="100" height="60" rx="12" fill="white" />
        <text x="10" y="20" font-size="8" font-weight="700" fill="var(--color-text-muted)" font-family="monospace">TOTTUS</text>
        <text x="10" y="38" font-size="12" font-weight="700" fill="var(--color-tino-800)" font-family="monospace">S/ 28.40</text>
        <text x="10" y="52" font-size="8" fill="var(--color-text-muted)" font-family="monospace">→ estable</text>
      </g>
      <g transform="translate(146 124)" opacity="0.85">
        <rect width="100" height="60" rx="12" fill="white" />
        <text x="10" y="20" font-size="8" font-weight="700" fill="var(--color-text-muted)" font-family="monospace">MASS</text>
        <text x="10" y="38" font-size="12" font-weight="700" fill="var(--color-semantic-positive)" font-family="monospace">S/ 26.50</text>
        <text x="10" y="52" font-size="8" fill="var(--color-semantic-positive)" font-weight="600" font-family="monospace">↓ mejor precio</text>
      </g>
    </g>

    <g v-else-if="type === 'savings'">
      <!-- Savings jar / chart -->
      <g transform="translate(140 100)">
        <circle r="60" fill="var(--color-sole-300)" />
        <circle r="50" fill="var(--color-sole-400)" />
        <text y="-6" text-anchor="middle" font-size="9" font-weight="700" fill="rgba(255,255,255,0.85)" font-family="monospace" letter-spacing="1">AHORRO</text>
        <text y="20" text-anchor="middle" font-size="32" font-weight="700" fill="white" font-family="serif">387</text>
        <text y="36" text-anchor="middle" font-size="9" font-weight="600" fill="rgba(255,255,255,0.9)" font-family="monospace">SOLES · MES</text>
      </g>
      <!-- Coins -->
      <g transform="translate(48 56)">
        <circle r="12" fill="var(--color-sole-500)" />
        <text y="3" text-anchor="middle" font-size="11" font-weight="700" fill="white" font-family="serif">S/</text>
      </g>
      <g transform="translate(220 76)">
        <circle r="10" fill="var(--color-sole-600)" />
        <text y="3" text-anchor="middle" font-size="9" font-weight="700" fill="white" font-family="serif">S/</text>
      </g>
      <g transform="translate(54 152)">
        <circle r="9" fill="var(--color-sole-500)" />
        <text y="3" text-anchor="middle" font-size="8" font-weight="700" fill="white" font-family="serif">S/</text>
      </g>
      <g transform="translate(218 156)">
        <circle r="11" fill="var(--color-sole-400)" />
        <text y="3" text-anchor="middle" font-size="10" font-weight="700" fill="white" font-family="serif">S/</text>
      </g>
    </g>

    <g v-else-if="type === 'wholesaler'">
      <!-- Boxes / stack -->
      <g transform="translate(86 50)">
        <rect width="60" height="60" rx="8" fill="var(--color-sole-500)" />
        <rect x="6" y="6" width="48" height="48" rx="4" fill="var(--color-sole-400)" />
        <text x="30" y="36" text-anchor="middle" font-size="24">📦</text>
      </g>
      <g transform="translate(140 70)">
        <rect width="60" height="60" rx="8" fill="var(--color-tino-600)" />
        <rect x="6" y="6" width="48" height="48" rx="4" fill="var(--color-tino-500)" />
        <text x="30" y="36" text-anchor="middle" font-size="24">📦</text>
      </g>
      <g transform="translate(112 110)">
        <rect width="60" height="60" rx="8" fill="var(--color-sole-600)" />
        <rect x="6" y="6" width="48" height="48" rx="4" fill="var(--color-sole-500)" />
        <text x="30" y="36" text-anchor="middle" font-size="24">📦</text>
      </g>
      <!-- Price tag -->
      <g transform="translate(180 138)">
        <path d="M0 0 L24 0 L36 12 L24 24 L0 24 Z" fill="var(--color-sole-500)" />
        <circle cx="6" cy="12" r="2" fill="white" />
        <text x="20" y="16" text-anchor="middle" font-size="9" font-weight="700" fill="white" font-family="monospace">+18%</text>
      </g>
    </g>
  </svg>
</template>

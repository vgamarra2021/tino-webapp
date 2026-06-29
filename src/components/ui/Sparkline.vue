<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    points: { date: string; price: number }[]
    width?: number
    height?: number
    stroke?: string
    fill?: string
    showDots?: boolean
  }>(),
  {
    width: 120,
    height: 36,
    stroke: 'var(--color-tino-500)',
    fill: 'var(--color-tino-500)',
    showDots: false,
  },
)

const path = computed(() => {
  if (props.points.length < 2) return { line: '', area: '' }
  const values = props.points.map((p) => p.price)
  const min = Math.min(...values)
  const max = Math.max(...values)
  const range = max - min || 1
  const stepX = props.width / (props.points.length - 1)
  const pad = 3
  const innerH = props.height - pad * 2

  const coords = props.points.map((p, i) => {
    const x = i * stepX
    const y = pad + innerH - ((p.price - min) / range) * innerH
    return [x, y] as const
  })

  const line = coords
    .map(([x, y], i) => (i === 0 ? `M${x},${y}` : `L${x},${y}`))
    .join(' ')

  const area = `${line} L${props.width},${props.height} L0,${props.height} Z`

  return { line, area, coords }
})

const trend = computed(() => {
  if (props.points.length < 2) return 'flat'
  const first = props.points[0].price
  const last = props.points[props.points.length - 1].price
  if (last < first * 0.97) return 'down'
  if (last > first * 1.03) return 'up'
  return 'flat'
})

const strokeColor = computed(() => {
  if (props.stroke !== 'var(--color-tino-500)') return props.stroke
  if (trend.value === 'down') return 'var(--color-semantic-positive)'
  if (trend.value === 'up') return 'var(--color-semantic-negative)'
  return 'var(--color-tino-500)'
})

const gradientId = computed(() => `sparkline-grad-${Math.random().toString(36).slice(2, 9)}`)
</script>

<template>
  <svg
    :viewBox="`0 0 ${width} ${height}`"
    :width="width"
    :height="height"
    class="overflow-visible"
    role="img"
    aria-label="Histórico de precios"
  >
    <defs>
      <linearGradient :id="gradientId" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" :stop-color="strokeColor" stop-opacity="0.28" />
        <stop offset="1" :stop-color="strokeColor" stop-opacity="0" />
      </linearGradient>
    </defs>
    <path
      v-if="path.area"
      :d="path.area"
      :fill="`url(#${gradientId})`"
    />
    <path
      v-if="path.line"
      :d="path.line"
      fill="none"
      :stroke="strokeColor"
      stroke-width="1.6"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <g v-if="showDots && path.coords">
      <circle
        v-for="(pt, i) in path.coords"
        :key="i"
        :cx="pt[0]"
        :cy="pt[1]"
        r="1.6"
        :fill="strokeColor"
      />
    </g>
  </svg>
</template>

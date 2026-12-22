<script setup lang="ts">
// Decorative strokes over each discipline: water (wave), road (lane markings), trail (dashes)
defineProps<{ kind: 'agua' | 'carretera' | 'pista' }>()
</script>

<template>
  <svg
    class="block h-6 w-full"
    viewBox="0 0 480 24"
    preserveAspectRatio="none"
    aria-hidden="true"
    fill="none"
  >
    <path
      v-if="kind === 'agua'"
      d="M0 12 q10 -10 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0"
      stroke="var(--color-rana-light)"
      stroke-width="5"
    />
    <template v-else-if="kind === 'carretera'">
      <rect y="1" width="480" height="22" fill="var(--color-ink)" />
      <line
        x1="10"
        y1="12"
        x2="480"
        y2="12"
        stroke="white"
        stroke-width="3"
        stroke-dasharray="26 18"
      />
    </template>
    <template v-else>
      <line
        x1="0"
        y1="6"
        x2="480"
        y2="6"
        stroke="var(--color-rana-light)"
        stroke-width="5"
        stroke-dasharray="14 18"
      />
      <line
        x1="16"
        y1="18"
        x2="480"
        y2="18"
        stroke="var(--color-rana-light)"
        stroke-width="5"
        stroke-dasharray="14 18"
      />
    </template>
  </svg>
</template>

<template>
  <div class="stars" :aria-label="`${value.toFixed(1)} / 5`">
    <span v-for="i in 5" :key="i" class="star" :data-on="i <= filled">★</span>
    <span class="count" v-if="count">({{ count }})</span>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  value: { type: Number, default: 0 },
  count: { type: Number, default: 0 }
})

const filled = computed(() => Math.round(Math.max(0, Math.min(5, props.value))))
</script>

<style scoped>
.stars{ display:flex; align-items:center; gap:6px; color: var(--c-muted); font-size: 14px; }
.star{ opacity:.25; }
.star[data-on="true"]{ opacity:1; color: color-mix(in srgb, var(--c-accent) 72%, #fff); }
.count{ opacity:.8; }
</style>

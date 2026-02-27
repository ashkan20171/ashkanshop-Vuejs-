<template>
  <nav class="crumbs" aria-label="Breadcrumb">
    <RouterLink class="home" to="/">{{ isFa ? 'خانه' : 'Home' }}</RouterLink>
    <span class="sep">/</span>

    <template v-for="(it, idx) in items" :key="idx">
      <RouterLink v-if="it.to" class="link" :to="it.to">{{ it.label }}</RouterLink>
      <span v-else class="current" aria-current="page">{{ it.label }}</span>
      <span v-if="idx !== items.length - 1" class="sep">/</span>
    </template>
  </nav>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

defineProps({
  items: { type: Array, default: () => [] }
})

const { locale } = useI18n()
const isFa = computed(() => locale.value === 'fa')
</script>

<style scoped>
.crumbs{
  display:flex; align-items:center; gap:8px;
  color: var(--c-muted);
  padding: 10px 0 0;
  flex-wrap: wrap;
}
.sep{ opacity:.6 }
.link, .home{
  text-decoration:none;
  color: var(--c-muted);
}
.link:hover, .home:hover{ color: var(--c-text) }
.current{ color: var(--c-text) }
</style>

<template>
  <button v-if="show" class="fab" type="button" @click="goTop" :aria-label="label">
    ↑
  </button>
</template>

<script setup>
import { onMounted, onUnmounted, ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { locale } = useI18n()
const show = ref(false)
const label = computed(() => (locale.value === 'fa' ? 'بازگشت به بالا' : 'Back to top'))

function onScroll() {
  show.value = (window.scrollY || 0) > 500
}
function goTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<style scoped>
.fab{
  position: fixed;
  inset-inline-end: 18px;
  inset-block-end: 18px;
  width: 44px;
  height: 44px;
  border-radius: 999px;
  border: 1px solid var(--c-border);
  background: color-mix(in srgb, var(--c-card) 85%, transparent);
  color: var(--c-text);
  cursor: pointer;
  box-shadow: 0 20px 45px rgba(0,0,0,.25);
}
.fab:hover{ transform: translateY(-2px); }
</style>

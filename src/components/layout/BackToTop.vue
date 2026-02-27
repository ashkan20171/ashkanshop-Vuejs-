<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import BaseButton from '../ui/BaseButton.vue'

const show = ref(false)
function onScroll(){ show.value = window.scrollY > 600 }
function go(){ window.scrollTo({ top: 0, behavior: 'smooth' }) }

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <div class="wrap" v-if="show">
    <BaseButton variant="secondary" size="sm" @click="go">↑</BaseButton>
  </div>
</template>

<style scoped>
.wrap{ position: fixed; inset-inline-end: 1rem; inset-block-end: 4.6rem; z-index: 55; }
</style>

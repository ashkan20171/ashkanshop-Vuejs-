<script setup>
import { computed } from 'vue'
import { useToast } from '../../plugins/toast'
import BaseButton from './BaseButton.vue'

const toast = useToast()
const items = computed(() => toast.state.items)
</script>

<template>
  <div class="toasts" aria-live="polite" aria-relevant="additions removals">
    <div v-for="t in items" :key="t.id" class="toast" :class="`toast--${t.type}`" role="status">
      <div class="toast__msg">{{ t.message }}</div>
      <BaseButton variant="ghost" size="sm" @click="toast.remove(t.id)">×</BaseButton>
    </div>
  </div>
</template>

<style scoped>
.toasts{
  position: fixed;
  inset-inline-end: 1rem;
  inset-block-end: 1rem;
  display: grid;
  gap: .6rem;
  z-index: 60;
  width: min(360px, calc(100vw - 2rem));
}
.toast{
  display:flex; align-items:center; justify-content:space-between; gap:.7rem;
  padding:.75rem .75rem .75rem .9rem;
  border-radius: 16px;
  border: 1px solid var(--c-border);
  background: color-mix(in oklab, var(--c-surface) 92%, var(--c-bg) 8%);
  box-shadow: var(--shadow-soft);
}
.toast__msg{ font-weight:700; }
.toast--success{ border-color: color-mix(in oklab, var(--c-success) 45%, var(--c-border) 55%); }
.toast--danger{ border-color: color-mix(in oklab, var(--c-danger) 45%, var(--c-border) 55%); }
.toast--info{ border-color: color-mix(in oklab, var(--c-primary) 40%, var(--c-border) 60%); }
</style>

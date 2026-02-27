<template>
  <div class="toasts" aria-live="polite" aria-relevant="additions">
    <div v-for="t in state.items" :key="t.id" class="toast" :data-type="t.type">
      {{ t.message }}
    </div>
  </div>
</template>

<script setup>
import { inject } from 'vue'

const state = inject('toastState')
</script>

<style scoped>
.toasts{
  position:fixed;
  inset-inline-end:16px;
  inset-block-end:16px;
  display:flex;
  flex-direction:column;
  gap:10px;
  z-index:80;
}
.toast{
  max-width: 360px;
  padding:12px 14px;
  border-radius:14px;
  border:1px solid var(--c-border);
  background: color-mix(in srgb, var(--c-card) 92%, transparent);
  box-shadow: 0 18px 60px rgba(0,0,0,.25);
  color: var(--c-text);
}
.toast[data-type="success"]{ border-color: color-mix(in srgb, var(--c-success) 45%, var(--c-border)); }
.toast[data-type="error"]{ border-color: color-mix(in srgb, var(--c-danger) 45%, var(--c-border)); }
</style>

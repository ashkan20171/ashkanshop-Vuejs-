<template>
  <button class="icon-btn" type="button" @click="openCart" :aria-label="t('cart.title')">
    <span class="pill">🛒</span>
    <span v-if="count" class="badge">{{ count }}</span>
  </button>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useCartStore } from '../stores/useCartStore'
import { useUiStore } from '../stores/useUiStore'

const { t } = useI18n()
const cart = useCartStore()
const ui = useUiStore()

const count = computed(() => cart.count)

function openCart() {
  ui.openCart()
}
</script>

<style scoped>
.badge{
  position:absolute;
  inset-inline-end:-6px;
  inset-block-start:-6px;
  min-width:18px;
  height:18px;
  padding:0 6px;
  border-radius:999px;
  font-size:12px;
  display:flex;
  align-items:center;
  justify-content:center;
  background:var(--c-danger);
  color:white;
  border:1px solid rgba(255,255,255,.25);
}
</style>

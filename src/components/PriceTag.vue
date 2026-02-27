<template>
  <div class="price">
    <span class="now">{{ now }}</span>
    <span v-if="was" class="was">{{ was }}</span>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { formatMoney } from '../utils/money'

const props = defineProps({
  price: { type: Number, required: true },
  salePrice: { type: Number, default: null }
})

const { locale } = useI18n()

const now = computed(() => formatMoney(typeof props.salePrice === 'number' ? props.salePrice : props.price, locale.value))
const was = computed(() => (typeof props.salePrice === 'number' ? formatMoney(props.price, locale.value) : ''))
</script>

<style scoped>
.price{ display:flex; align-items:baseline; gap:10px; }
.now{ font-weight:800; }
.was{ color:var(--c-muted); text-decoration:line-through; font-size: .92em; }
</style>

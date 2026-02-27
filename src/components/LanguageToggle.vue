<template>
  <button class="icon-btn" type="button" @click="toggle" :aria-label="isFa ? 'Switch to English' : 'تغییر به فارسی'">
    <span class="pill">{{ isFa ? 'EN' : 'FA' }}</span>
  </button>
</template>

<script setup>
import { useLocale } from '../composables/useLocale'

const { isFa, toggle } = useLocale()
</script>

<template>
  <button class="icon-btn" type="button" @click="toggle" :aria-label="theme === 'dark' ? 'Switch to light' : 'Switch to dark'">
    <span class="pill">{{ theme === 'dark' ? '☾' : '☀' }}</span>
  </button>
</template>

<script setup>
import { useTheme } from '../composables/useTheme'

const { theme, toggle } = useTheme()
</script>

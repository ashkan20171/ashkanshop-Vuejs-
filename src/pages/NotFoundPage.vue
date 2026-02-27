<template>
  <section class="container">
    <div class="box">
      <h1>404</h1>
      <p class="muted">{{ t('errors.notFound') }}</p>
      <RouterLink class="btn" to="/">{{ t('nav.home') }}</RouterLink>
    </div>
  </section>
</template>

<script setup>
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
</script>

<style scoped>
.box{ margin: 28px 0; border:1px dashed var(--c-border); border-radius: 22px; padding: 18px; text-align:center; }
.muted{ color: var(--c-muted); }
.btn{ display:inline-flex; align-items:center; justify-content:center; text-decoration:none; border:1px solid var(--c-border); background: var(--c-card); color: var(--c-text); padding:12px 16px; border-radius: 18px; margin-top: 12px; }
</style>

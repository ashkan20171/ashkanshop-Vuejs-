<template>
  <section class="container">
    <div class="card">
      <h1>{{ isFa ? 'حریم خصوصی' : 'Privacy' }}</h1>
      <p class="muted">
        {{ isFa
          ? 'در این دمو فقط تنظیمات زبان، تم و سبد خرید داخل مرورگر ذخیره می‌شود.'
          : 'This demo stores only locale, theme, and cart data in your browser.'
        }}
      </p>
      <ul>
        <li>{{ isFa ? 'کوکی ضروری: ذخیره تنظیمات' : 'Essential: store preferences' }}</li>
        <li>{{ isFa ? 'بدون ارسال داده به سرور' : 'No server-side tracking' }}</li>
      </ul>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { locale } = useI18n()
const isFa = computed(() => locale.value === 'fa')
</script>

<style scoped>
.card{ margin: 18px 0; border:1px solid var(--c-border); background: var(--c-card); border-radius: 26px; padding: 18px; }
.muted{ color: var(--c-muted); }
</style>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import BaseCard from './ui/BaseCard.vue'

const { t, locale } = useI18n()
const isFa = computed(() => locale.value === 'fa')

const items = computed(() => ([
  { name: isFa.value ? 'کارفرما' : 'Hiring Manager', role: isFa.value ? 'B2B SaaS' : 'B2B SaaS', quote: isFa.value ? 'کد تمیز و ساختار قابل توسعه دقیقاً همون چیزیه که دنبالشم.' : 'Clean code and scalable structure—exactly what I look for.' },
  { name: isFa.value ? 'طراح UI' : 'UI Designer', role: isFa.value ? 'Product' : 'Product', quote: isFa.value ? 'رنگ‌ها و فاصله‌گذاری‌ها حس لوکس و مرتب می‌ده.' : 'The colors and spacing feel premium and consistent.' },
  { name: isFa.value ? 'توسعه‌دهنده' : 'Developer', role: 'Frontend', quote: isFa.value ? 'دو زبانه واقعی + RTL/LTR عالی پیاده شده.' : 'True bilingual with proper RTL/LTR handling.' },
]))
</script>

<template>
  <section id="testimonials" class="section">
    <div class="container">
      <div class="head">
        <h2 class="title">{{ t('nav.testimonials') }}</h2>
        <p class="sub">
          {{ isFa ? 'چند نظر نمونه برای نمایش کامپوننت‌ها.' : 'A few sample testimonials to showcase components.' }}
        </p>
      </div>

      <div class="grid">
        <BaseCard v-for="(it,i) in items" :key="i" class="card">
          <p class="quote">“{{ it.quote }}”</p>
          <div class="meta">
            <div class="name">{{ it.name }}</div>
            <div class="role">{{ it.role }}</div>
          </div>
        </BaseCard>
      </div>
    </div>
  </section>
</template>

<style scoped>
.section{ padding: 2.8rem 0; }
.head{ display:grid; gap:.55rem; margin-bottom: 1.1rem; }
.title{ font-size:1.9rem; letter-spacing:-.03em; }
.sub{ opacity:.85; }
.grid{ display:grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; }
.card{ padding: 1.15rem; }
.quote{ font-weight:850; line-height:1.6; }
.meta{ margin-top: 1rem; display:flex; justify-content:space-between; gap:1rem; opacity:.85; }
.name{ font-weight:1000; }
.role{ font-weight:800; }
@media (max-width: 980px){ .grid{ grid-template-columns: 1fr; } }
</style>

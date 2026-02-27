<template>
  <section class="container">
    <div class="card">
      <h1>{{ isFa ? 'وبلاگ' : 'Blog' }}</h1>
      <p class="muted">
        {{ isFa
          ? 'برای فروشگاه واقعی: مقالات سئو + آموزش محصول + مقایسه‌ها.'
          : 'For real stores: SEO articles, guides, comparisons.'
        }}
      </p>
      <div class="grid">
        <div class="post" v-for="p in posts" :key="p.id">
          <div class="title">{{ isFa ? p.faTitle : p.enTitle }}</div>
          <div class="muted">{{ isFa ? p.faExcerpt : p.enExcerpt }}</div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { locale } = useI18n()
const isFa = computed(() => locale.value === 'fa')

const posts = [
  { id: 1, faTitle: 'چطور محصول مناسب انتخاب کنیم؟', enTitle: 'How to pick the right product', faExcerpt: 'چک‌لیست کوتاه برای انتخاب سریع.', enExcerpt: 'A short checklist for faster choices.' },
  { id: 2, faTitle: 'روانشناسی رنگ در خرید آنلاین', enTitle: 'Color psychology in e-commerce', faExcerpt: 'چرا رنگ دکمه‌ها مهم است.', enExcerpt: 'Why CTA colors matter.' }
]
</script>

<style scoped>
.card{ margin: 18px 0; border:1px solid var(--c-border); background: var(--c-card); border-radius: 26px; padding: 18px; }
.muted{ color: var(--c-muted); }
.grid{ display:grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-top: 14px; }
.post{ border:1px solid var(--c-border); border-radius: 22px; padding: 14px; background: color-mix(in srgb, var(--c-bg) 18%, var(--c-card)); display:flex; flex-direction:column; gap:8px; }
.title{ font-weight:900; }
@media (max-width: 980px){
  .grid{ grid-template-columns: 1fr; }
}
</style>

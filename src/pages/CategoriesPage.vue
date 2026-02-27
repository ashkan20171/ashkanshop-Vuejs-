<template>
  <section class="container">
    <Breadcrumbs :items="[{ label: t('nav.categories') }]" />

    <div class="head">
      <h1>{{ t('nav.categories') }}</h1>
      <p class="muted">{{ isFa ? 'برای شروع خرید، یک دسته‌بندی انتخاب کن.' : 'Pick a category to start shopping.' }}</p>
    </div>

    <div class="grid">
      <RouterLink
        v-for="c in cats"
        :key="c.id"
        class="card"
        :to="`/category/${c.id}`"
      >
        <div class="icon">{{ iconOf(c.icon) }}</div>
        <div class="txt">
          <div class="title">{{ nameOf(c) }}</div>
          <div class="sub">{{ countBy(c.id) }} {{ isFa ? 'محصول' : 'items' }}</div>
        </div>
        <div class="go">›</div>
      </RouterLink>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useProductsStore } from '../stores/useProductsStore'
import Breadcrumbs from '../components/Breadcrumbs.vue'

const { t, locale } = useI18n()
const isFa = computed(() => locale.value === 'fa')

const ps = useProductsStore()
const cats = computed(() => ps.categories.filter(c => c.id !== 'all'))

function nameOf(c){ return isFa.value ? c.name.fa : c.name.en }
function countBy(id){ return ps.products.filter(p => p.category === id).length }

function iconOf(code){
  const map = {
    'cat:electronics': '⚡',
    'cat:fashion': '🧥',
    'cat:home': '🏠',
    'cat:sports': '🏸',
    'cat:all': '✨'
  }
  return map[code] || '•'
}
</script>

<style scoped>
.head{ margin: 18px 0 10px; }
.muted{ color: var(--c-muted); margin: 6px 0 0; }
.grid{
  margin-top: 14px;
  display:grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}
.card{
  border:1px solid var(--c-border);
  background: var(--c-card);
  border-radius: 22px;
  padding: 14px;
  text-decoration:none;
  color: var(--c-text);
  display:flex;
  gap: 12px;
  align-items:center;
  box-shadow: var(--shadow-sm);
}
.card:hover{ transform: translateY(-1px); box-shadow: var(--shadow); }
.icon{
  width: 46px; height: 46px; border-radius: 16px;
  display:flex; align-items:center; justify-content:center;
  background: radial-gradient(circle at 20% 20%, rgba(20,184,166,.22), rgba(59,130,246,.14));
  border: 1px solid rgba(255,255,255,.10);
  font-size: 20px;
}
.txt{ flex:1; min-width:0 }
.title{ font-weight: 800; }
.sub{ color: var(--c-muted); margin-top: 2px; font-size: 13px; }
.go{ color: var(--c-muted); font-size: 20px; }
@media (max-width: 920px){ .grid{ grid-template-columns: 1fr 1fr; } }
@media (max-width: 560px){ .grid{ grid-template-columns: 1fr; } }
</style>

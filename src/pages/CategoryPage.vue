<template>
  <section class="container">
    <Breadcrumbs :items="crumbs" />

    <div class="head">
      <div>
        <h1>{{ title }}</h1>
        <p class="muted">{{ subtitle }}</p>
      </div>
      <div class="actions">
        <RouterLink class="btn" to="/categories">{{ isFa ? 'همه دسته‌بندی‌ها' : 'All categories' }}</RouterLink>
        <RouterLink class="btn primary" to="/shop">{{ isFa ? 'فروشگاه' : 'Shop' }}</RouterLink>
      </div>
    </div>

    <FiltersBar />

    <div class="meta">
      <span class="muted">
        {{ isFa ? 'نتایج:' : 'Results:' }} {{ total }}
        <span v-if="total">• {{ isFa ? 'صفحه' : 'Page' }} {{ ps.page }}/{{ ps.pageCount }}</span>
      </span>
    </div>

    <div class="grid" v-if="loading">
      <SkeletonCard v-for="i in 12" :key="i" class="col" />
    </div>

    <div class="grid" v-else>
      <ProductCard v-for="p in list" :key="p.id" :p="p" />
    </div>

    <PaginationBar />

    <div v-if="!total" class="empty">
      <p class="muted">{{ isFa ? 'چیزی پیدا نشد. فیلترها را تغییر دهید.' : 'No results. Try adjusting filters.' }}</p>
    </div>
  </section>
</template>

<script setup>
import { computed, watchEffect } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useProductsStore } from '../stores/useProductsStore'
import { useSoftLoading } from '../composables/useSoftLoading'
import { useSeo } from '../composables/useSeo'
import Breadcrumbs from '../components/Breadcrumbs.vue'
import FiltersBar from '../components/FiltersBar.vue'
import ProductCard from '../components/ProductCard.vue'
import PaginationBar from '../components/PaginationBar.vue'
import SkeletonCard from '../components/SkeletonCard.vue'

const route = useRoute()
const { t, locale } = useI18n()
const isFa = computed(() => locale.value === 'fa')
const ps = useProductsStore()

const id = computed(() => String(route.params.id || 'all'))

watchEffect(() => {
  // set category on entry
  ps.setCategory(id.value)
})

const cat = computed(() => ps.categories.find(c => c.id === id.value))

const title = computed(() => cat.value ? (isFa.value ? cat.value.name.fa : cat.value.name.en) : (isFa.value ? 'دسته‌بندی' : 'Category'))
const subtitle = computed(() => isFa.value ? 'محصولات این دسته‌بندی را ببین و سریع فیلتر کن.' : 'Browse products in this category and filter fast.')

const crumbs = computed(() => ([
  { label: t('nav.categories'), to: '/categories' },
  { label: title.value }
]))

const { loading } = useSoftLoading(() => [ps.query, ps.category, ps.sort, ps.onlyInStock, ps.minPrice, ps.maxPrice, ps.minRating, ps.page], 260)
const list = computed(() => ps.paged)
const total = computed(() => ps.filtered.length)

useSeo(() => ({
  title: `${t('brand')} • ${title.value}`,
  description: isFa.value ? `محصولات دسته‌بندی ${title.value} در فروشگاه ${t('brand')}.` : `${title.value} products on ${t('brand')}.`
}))
</script>

<style scoped>
.head{
  margin: 10px 0 14px;
  display:flex;
  align-items:flex-end;
  justify-content: space-between;
  gap: 12px;
}
.actions{ display:flex; gap: 10px; flex-wrap: wrap; }
.muted{ color: var(--c-muted); margin: 6px 0 0; }
.meta{ margin: 10px 0; }
.grid{ display:grid; grid-template-columns: repeat(12, 1fr); gap: 12px; }
.grid :deep(.card), .grid :deep(.sk){ grid-column: span 4; }
.btn{
  border:1px solid var(--c-border);
  background: color-mix(in srgb, var(--c-card) 92%, transparent);
  color: var(--c-text);
  text-decoration:none;
  padding: 10px 14px;
  border-radius: 18px;
}
.primary{ background: radial-gradient(circle at 20% 20%, rgba(20,184,166,.9), rgba(59,130,246,.7)); border:1px solid rgba(255,255,255,.18); }
@media (max-width: 980px){ .grid :deep(.card), .grid :deep(.sk){ grid-column: span 6; } }
@media (max-width: 560px){ .grid :deep(.card), .grid :deep(.sk){ grid-column: span 12; } }
.empty{ margin-top: 14px; border:1px dashed var(--c-border); border-radius: 18px; padding: 14px; }
</style>

<template>
  <section class="container">
    <div class="head">
      <h1>{{ isFa ? 'جستجو' : 'Search' }}</h1>
      <p class="muted">
        {{ isFa ? 'نتایج بر اساس کلمه کلیدی و فیلترها نمایش داده می‌شود.' : 'Results are shown based on keyword and filters.' }}
      </p>
    </div>

    <FiltersBar />

    <div class="meta">
      <span class="muted">
        {{ isFa ? 'برای:' : 'For:' }}
        <span class="chip">{{ q || (isFa ? 'همه' : 'All') }}</span>
        • {{ isFa ? 'نتایج:' : 'Results:' }} {{ total }}
      </span>
    </div>

    <div class="grid" v-if="loading">
      <SkeletonCard v-for="i in 12" :key="i" class="col" />
    </div>

    <div class="grid" v-else>
      <ProductCard v-for="p in list" :key="p.id" :p="p" />
    </div>

    <PaginationBar />

    <div v-if="!total && !loading" class="empty">
      <p class="muted">{{ isFa ? 'چیزی پیدا نشد. فیلترها را تغییر دهید.' : 'No results. Try adjusting filters.' }}</p>
      <RouterLink class="btn" to="/shop">{{ isFa ? 'رفتن به فروشگاه' : 'Go to shop' }}</RouterLink>
    </div>
  </section>
</template>

<script setup>
import { computed, watchEffect } from 'vue'
import { useRoute } from 'vue-router'
import { useSoftLoading } from '../composables/useSoftLoading'
import { useI18n } from 'vue-i18n'
import { useProductsStore } from '../stores/useProductsStore'
import FiltersBar from '../components/FiltersBar.vue'
import ProductCard from '../components/ProductCard.vue'
import PaginationBar from '../components/PaginationBar.vue'
import SkeletonCard from '../components/SkeletonCard.vue'

const { locale } = useI18n()
const isFa = computed(() => locale.value === 'fa')

const route = useRoute()
const ps = useProductsStore()

const q = computed(() => String(route.query.q || '').trim())

watchEffect(() => {
  // Keep store query in sync with route
  ps.query = q.value
  // Optional category via query
  if (route.query.category) ps.category = String(route.query.category)
  if (route.query.page) ps.page = Number(route.query.page) || 1
})

const { loading } = useSoftLoading(() => [ps.query, ps.category, ps.sort, ps.onlyInStock, ps.minPrice, ps.maxPrice, ps.minRating, ps.page], 260)
const list = computed(() => ps.paged)
const total = computed(() => ps.filtered.length)
</script>

<style scoped>
.head{ margin: 10px 0 14px; }
.meta{ margin: 10px 0; }
.grid{ display:grid; grid-template-columns: repeat(12, 1fr); gap: 12px; }
.grid :deep(.card), .grid :deep(.sk){ grid-column: span 4; }
@media (max-width: 980px){ .grid :deep(.card), .grid :deep(.sk){ grid-column: span 6; } }
@media (max-width: 560px){ .grid :deep(.card), .grid :deep(.sk){ grid-column: span 12; } }
.empty{ margin-top: 14px; border:1px dashed var(--c-border); border-radius: 18px; padding: 14px; }
.btn{ display:inline-flex; padding: 12px 14px; border-radius: 18px; border:1px solid var(--c-border); background: transparent; color: var(--c-text); text-decoration:none; font-weight:900; margin-top: 10px; }
.chip{ display:inline-flex; padding: 4px 10px; border-radius: 999px; border: 1px solid var(--c-border); background: color-mix(in srgb, var(--c-card) 92%, transparent); font-weight: 900; }
</style>

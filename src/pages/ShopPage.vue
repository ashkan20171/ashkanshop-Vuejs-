<template>
  <section class="container">
    <div class="head">
      <h1>{{ t('shop.title') }}</h1>
      <p class="muted">{{ t('shop.freeShipping') }}</p>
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
import { computed } from 'vue'
import { useSoftLoading } from '../composables/useSoftLoading'
import { useI18n } from 'vue-i18n'
import { useProductsStore } from '../stores/useProductsStore'
import FiltersBar from '../components/FiltersBar.vue'
import ProductCard from '../components/ProductCard.vue'
import PaginationBar from '../components/PaginationBar.vue'
import SkeletonCard from '../components/SkeletonCard.vue'

const { t, locale } = useI18n()
const isFa = computed(() => locale.value === 'fa')
const ps = useProductsStore()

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
</style>

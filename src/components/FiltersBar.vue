<template>
  <section class="bar" aria-label="filters">
    <div class="left">
      <label class="sr" for="q">{{ t('actions.search') }}</label>
      <input id="q" class="input" :placeholder="t('actions.search')" :value="query" @input="onQuery" />

      <select class="select" :value="category" @change="onCategory">
        <option v-for="c in categories" :key="c.id" :value="c.id">{{ nameOf(c) }}</option>
      </select>

      <label class="check">
        <input type="checkbox" :checked="onlyInStock" @change="toggle" />
        <span>{{ t('shop.inStock') }}</span>
      </label>
    </div>

    <div class="right">
      <div class="mini">
        <span class="muted">{{ isFa ? 'قیمت' : 'Price' }}</span>
        <div class="range">
          <input class="rng" type="range" :min="bounds.min" :max="bounds.max" :value="minPrice" @input="onMinPrice" />
          <input class="rng" type="range" :min="bounds.min" :max="bounds.max" :value="maxPrice" @input="onMaxPrice" />
        </div>
        <span class="muted small">{{ money(minPrice) }} – {{ money(maxPrice) }}</span>
      </div>

      <div class="mini">
        <span class="muted">{{ isFa ? 'امتیاز' : 'Rating' }}</span>
        <select class="select" :value="minRating" @change="onRating">
          <option :value="0">{{ isFa ? 'همه' : 'Any' }}</option>
          <option :value="3">{{ isFa ? '۳ به بالا' : '3+' }}</option>
          <option :value="4">{{ isFa ? '۴ به بالا' : '4+' }}</option>
          <option :value="4.5">{{ isFa ? '۴.۵ به بالا' : '4.5+' }}</option>
        </select>
      </div>

      <div class="mini">
        <span class="muted">{{ t('shop.sort') }}</span>
        <select class="select" :value="sort" @change="onSort">
          <option value="featured">{{ t('shop.sortOptions.featured') }}</option>
          <option value="new">{{ t('shop.sortOptions.new') }}</option>
          <option value="priceAsc">{{ t('shop.sortOptions.priceAsc') }}</option>
          <option value="priceDesc">{{ t('shop.sortOptions.priceDesc') }}</option>
          <option value="rating">{{ t('shop.sortOptions.rating') }}</option>
        </select>
      </div>

      <button class="btn" type="button" @click="reset">{{ isFa ? 'ریست' : 'Reset' }}</button>
    </div>
  </section>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { useProductsStore } from '../stores/useProductsStore'
import { formatMoney } from '../utils/money'

const { t, locale } = useI18n()
const isFa = computed(() => locale.value === 'fa')
const store = useProductsStore()

const query = computed(() => store.query)
const category = computed(() => store.category)
const sort = computed(() => store.sort)
const onlyInStock = computed(() => store.onlyInStock)
const categories = computed(() => store.categories)
const bounds = computed(() => store.priceBounds)
const minPrice = computed(() => store.minPrice)
const maxPrice = computed(() => store.maxPrice)
const minRating = computed(() => store.minRating)

function nameOf(c){ return locale.value === 'fa' ? c.name.fa : c.name.en }
function money(v){ return formatMoney(v, locale.value) }

onMounted(() => {
  // initialize price range once
  if (store.maxPrice === 999999) {
    store.setPriceRange(bounds.value.min, bounds.value.max)
  }
})

function onQuery(e){ store.setQuery(e.target.value) }
function onCategory(e){ store.setCategory(e.target.value) }
function onSort(e){ store.setSort(e.target.value) }
function toggle(){ store.toggleInStock() }

function onMinPrice(e){
  const v = Number(e.target.value)
  store.setPriceRange(Math.min(v, store.maxPrice), store.maxPrice)
}
function onMaxPrice(e){
  const v = Number(e.target.value)
  store.setPriceRange(store.minPrice, Math.max(v, store.minPrice))
}
function onRating(e){ store.setMinRating(Number(e.target.value)) }
function reset(){ store.resetFilters() }
</script>

<style scoped>
.bar{
  display:flex;
  align-items:flex-start;
  justify-content:space-between;
  gap:12px;
  border:1px solid var(--c-border);
  background: color-mix(in srgb, var(--c-card) 92%, transparent);
  border-radius: 18px;
  padding: 12px;
}
.left, .right{ display:flex; align-items:center; gap:10px; flex-wrap:wrap; }
.right{ justify-content:flex-end; }
.mini{ display:grid; gap:6px; align-items:center; }
.input{
  height: 40px;
  border-radius: 14px;
  border:1px solid var(--c-border);
  background: color-mix(in srgb, var(--c-bg) 30%, var(--c-card));
  color: var(--c-text);
  padding: 0 12px;
  min-width: 220px;
}
.select{
  height: 40px;
  border-radius: 14px;
  border:1px solid var(--c-border);
  background: color-mix(in srgb, var(--c-bg) 30%, var(--c-card));
  color: var(--c-text);
  padding: 0 12px;
}
.check{ display:flex; align-items:center; gap:8px; color: var(--c-muted); }
.range{ display:grid; gap:6px; min-width: 220px; }
.rng{ width: 220px; }
.small{ font-size: 12px; }
.btn{ height: 40px; border-radius: 14px; padding: 0 12px; border:1px solid var(--c-border); background: color-mix(in srgb, var(--c-card) 85%, transparent); color: var(--c-text); cursor:pointer; }
@media (max-width: 980px){
  .bar{ flex-direction:column; align-items:stretch; }
  .right{ justify-content:flex-start; }
  .rng{ width: 100%; }
  .range{ min-width: 180px; width: 100%; }
}
</style>

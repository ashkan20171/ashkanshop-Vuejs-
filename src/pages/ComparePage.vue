<template>
  <section class="container">
    <div class="head">
      <h1>{{ t('compare.title') }}</h1>
      <p class="muted">{{ t('compare.subtitle') }}</p>
    </div>

    <div v-if="rows.length < 2" class="empty">
      <p class="muted">{{ t('compare.needTwo') }}</p>
      <RouterLink class="btn" to="/shop">{{ t('nav.shop') }}</RouterLink>
    </div>

    <div v-else class="table">
      <div class="r h">
        <div class="k"></div>
        <div v-for="p in rows" :key="p.id" class="c">
          <RouterLink class="pname" :to="`/product/${p.id}`">{{ titleOf(p) }}</RouterLink>
          <button class="x" type="button" @click="cmp.remove(p.id)" :aria-label="t('actions.remove')">×</button>
        </div>
      </div>

      <div class="r">
        <div class="k">{{ t('product.price') }}</div>
        <div v-for="p in rows" :key="p.id" class="c"><PriceTag :price="p.price" :salePrice="p.salePrice" /></div>
      </div>

      <div class="r">
        <div class="k">{{ t('product.rating') }}</div>
        <div v-for="p in rows" :key="p.id" class="c"><RatingStars :value="p.rating" :count="p.reviewsCount" /></div>
      </div>

      <div class="r">
        <div class="k">{{ t('product.stock') }}</div>
        <div v-for="p in rows" :key="p.id" class="c">
          <span class="stock" :data-ok="p.stock>0">{{ p.stock>0 ? t('shop.inStock') : t('shop.outOfStock') }}</span>
        </div>
      </div>

      <div class="r">
        <div class="k">{{ t('product.category') }}</div>
        <div v-for="p in rows" :key="p.id" class="c">{{ p.category }}</div>
      </div>

      <div class="r">
        <div class="k">{{ t('actions.addToCart') }}</div>
        <div v-for="p in rows" :key="p.id" class="c">
          <button class="btn primary" type="button" :disabled="p.stock<=0" @click="cart.add(p.id,1)">{{ t('actions.addToCart') }}</button>
        </div>
      </div>
    </div>

    <div class="foot">
      <button class="btn" type="button" @click="cmp.clear()">{{ t('actions.clear') }}</button>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useCompareStore } from '../stores/useCompareStore'
import { useProductsStore } from '../stores/useProductsStore'
import { useCartStore } from '../stores/useCartStore'
import PriceTag from '../components/PriceTag.vue'
import RatingStars from '../components/RatingStars.vue'

const { t, locale } = useI18n()
const cmp = useCompareStore()
const ps = useProductsStore()
const cart = useCartStore()

const rows = computed(()=> cmp.ids.map(id => ps.byId(id)).filter(Boolean))
function titleOf(p){ return locale.value==='fa' ? p.title.fa : p.title.en }
</script>

<style scoped>
.head{ margin: 10px 0 14px; }
.empty{ border:1px dashed var(--c-border); border-radius: 18px; padding: 14px; }
.btn{ border:1px solid var(--c-border); padding: 10px 12px; border-radius: 14px; background: transparent; color: var(--c-text); cursor:pointer; text-decoration:none; display:inline-flex; align-items:center; justify-content:center; }
.btn.primary{ background: var(--c-accent); color:#fff; border-color: color-mix(in oklab, var(--c-accent), #000 10%); }
.table{ border:1px solid var(--c-border); border-radius: 22px; overflow:hidden; background: var(--c-surface); }
.r{ display:grid; grid-template-columns: 170px repeat(4, 1fr); }
.h{ background: color-mix(in oklab, var(--c-surface) 75%, var(--c-accent) 6%); }
.k, .c{ padding: 12px; border-bottom:1px solid var(--c-border); }
.k{ color: var(--c-muted); font-size: 12px; display:flex; align-items:center; }
.c{ position:relative; }
.pname{ font-weight: 800; color: var(--c-text); text-decoration:none; }
.x{ position:absolute; top: 8px; inset-inline-end: 8px; width: 28px; height: 28px; border-radius: 10px; border:1px solid var(--c-border); background: transparent; cursor:pointer; }
.stock{ display:inline-flex; padding: 6px 10px; border-radius: 999px; border:1px solid var(--c-border); font-size: 12px; }
.stock[data-ok="true"]{ border-color: color-mix(in oklab, var(--c-accent) 55%, var(--c-border)); }
.foot{ margin-top: 12px; }
@media (max-width: 980px){
  .r{ grid-template-columns: 140px repeat(2, 1fr); }
  .r .c:nth-child(n+4){ display:none; }
}
</style>

<template>
  <section class="container" v-if="loading">
    <div class="skgrid">
      <div class="skmedia"></div>
      <div class="skpanel">
        <div class="skl w60"></div>
        <div class="skl w35"></div>
        <div class="skl w80"></div>
        <div class="skl w75"></div>
        <div class="skl w40"></div>
      </div>
    </div>
  </section>

  <section class="container" v-else-if="p">
    <div class="crumbs">
      <RouterLink class="c" to="/shop">{{ t('nav.shop') }}</RouterLink>
      <span class="sep">/</span>
      <span class="c">{{ title }}</span>
    </div>

    <div class="grid">
      <div class="media" :style="heroStyle">
        <img v-if="heroUrl" class="img" :src="heroUrl" :alt="title" loading="lazy" />
      </div>

      <div class="panel">
        <h1 class="h1">{{ title }}</h1>
        <RatingStars :value="p.rating" :count="p.reviewsCount" />

        <p class="desc">{{ desc }}</p>

        <div class="row">
          <PriceTag :price="p.price" :salePrice="p.salePrice" />
          <span class="stock" :data-ok="p.stock > 0">
            {{ p.stock > 0 ? t('shop.inStock') : t('shop.outOfStock') }}
          </span>
        </div>

        <div class="row">
          <QuantityStepper v-model="qty" :label="isFa ? 'تعداد' : 'Quantity'" />
          <button class="btn" type="button" @click="wish" :aria-pressed="wishOn">
            {{ wishOn ? (isFa ? 'در علاقه‌مندی‌ها' : 'Wishlisted') : (isFa ? 'افزودن به علاقه‌مندی' : 'Add to wishlist') }}
          </button>
        </div>

        <div class="row">
          <button class="btn primary" type="button" :disabled="p.stock <= 0" @click="addToCart">
            {{ t('actions.addToCart') }}
          </button>
          <RouterLink class="btn" to="/checkout" @click="buyNow" :aria-disabled="p.stock <= 0">
            {{ t('actions.buyNow') }}
          </RouterLink>
        </div>

        <div class="spec">
          <div class="k">SKU</div><div class="v">{{ p.sku }}</div>
          <div class="k">Stock</div><div class="v">{{ p.stock }}</div>
          <div class="k">Category</div><div class="v">{{ p.category }}</div>
        </div>
      </div>
    </div>

    <ReviewsPanel :product-id="p.id" />
  </section>

  <section class="container" v-else>
    <div class="empty">
      <p class="muted">{{ t('errors.notFound') }}</p>
      <RouterLink class="btn" to="/shop">{{ t('nav.shop') }}</RouterLink>
    </div>
  </section>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useSoftLoading } from '../composables/useSoftLoading'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'
import { useProductsStore } from '../stores/useProductsStore'
import { useCartStore } from '../stores/useCartStore'
import { useWishlistStore } from '../stores/useWishlistStore'
import { useUiStore } from '../stores/useUiStore'
import { gradientStyle } from '../utils/gradients'
import { resolveAsset } from '../utils/imageMap'

import RatingStars from '../components/RatingStars.vue'
import PriceTag from '../components/PriceTag.vue'
import QuantityStepper from '../components/QuantityStepper.vue'
import ProductGallery from '../components/ProductGallery.vue'
import ReviewsPanel from '../components/ReviewsPanel.vue'

const { t, locale } = useI18n()
const isFa = computed(() => locale.value === 'fa')

const route = useRoute()
const { loading } = useSoftLoading(() => [route.params.id, locale.value], 240)
const ps = useProductsStore()
const cart = useCartStore()
const wishStore = useWishlistStore()
const ui = useUiStore()

const p = computed(() => ps.byId(route.params.id))
const title = computed(() => (p.value ? (locale.value === 'fa' ? p.value.title.fa : p.value.title.en) : ''))
const desc = computed(() => (p.value ? (locale.value === 'fa' ? p.value.description.fa : p.value.description.en) : ''))
const heroStyle = computed(() => gradientStyle(p.value?.images?.[0]))

const qty = ref(1)
const wishOn = computed(() => (p.value ? wishStore.has(p.value.id) : false))

function addToCart(){
  if (!p.value || p.value.stock <= 0) return
  cart.add(p.value.id, qty.value)
  ui.openCart()
}

function buyNow(){
  if (!p.value || p.value.stock <= 0) return
  cart.add(p.value.id, qty.value)
}

function wish(){
  if (!p.value) return
  wishStore.toggle(p.value.id)
}
</script>

<style scoped>
.skgrid{ display:grid; grid-template-columns: 1fr 1fr; gap: 14px; margin: 18px 0; }
.skmedia{ height: 420px; border-radius: 26px; border:1px solid var(--c-border);
  background: linear-gradient(90deg, rgba(127,127,127,.15), rgba(127,127,127,.28), rgba(127,127,127,.15));
  background-size: 220% 100%; animation: sh 1.2s ease-in-out infinite;
}
.skpanel{ border:1px solid var(--c-border); border-radius: 26px; padding: 18px; background: var(--c-card); display:grid; gap: 10px; }
.skl{ height: 12px; border-radius: 999px;
  background: linear-gradient(90deg, rgba(127,127,127,.15), rgba(127,127,127,.28), rgba(127,127,127,.15));
  background-size: 220% 100%; animation: sh 1.2s ease-in-out infinite;
}
.w60{ width: 60%; } .w35{ width: 35%; } .w80{ width: 80%; } .w75{ width: 75%; } .w40{ width: 40%; }
@keyframes sh{ 0%{ background-position: 0% 0; } 100%{ background-position: -200% 0; } }
@media (max-width: 980px){ .skgrid{ grid-template-columns:1fr; } .skmedia{ height: 260px; } }
.crumbs{ display:flex; align-items:center; gap:10px; color: var(--c-muted); margin: 18px 0 10px; }
.c{ color: var(--c-muted); text-decoration:none; }
.c:hover{ color: var(--c-text); }
.sep{ opacity:.6; }
.grid{ display:grid; grid-template-columns: 1fr 1fr; gap: 14px; }
.media{ height: 420px; border-radius: 26px; border:1px solid var(--c-border); background-size: cover; box-shadow: 0 30px 120px rgba(0,0,0,.18); }

.media .img{width:100%;height:100%;object-fit:cover;display:block;border-radius:inherit;}
.panel{ border:1px solid var(--c-border); background: var(--c-card); border-radius: 26px; padding: 18px; display:flex; flex-direction:column; gap: 12px; }
.h1{ margin:0; font-size: clamp(22px, 3vw, 34px); }
.desc{ margin:0; color: var(--c-muted); }
.row{ display:flex; align-items:center; justify-content:space-between; gap: 10px; flex-wrap:wrap; }
.stock{ font-size: 12px; color: var(--c-muted); }
.stock[data-ok="true"]{ color: color-mix(in srgb, var(--c-success) 70%, var(--c-muted)); }
.btn{
  display:inline-flex;
  align-items:center;
  justify-content:center;
  text-decoration:none;
  border:1px solid var(--c-border);
  background: color-mix(in srgb, var(--c-card) 92%, transparent);
  color: var(--c-text);
  padding:12px 16px;
  border-radius: 18px;
  cursor:pointer;
}
.primary{
  flex:1;
  background: radial-gradient(circle at 20% 20%, rgba(20,184,166,.9), rgba(59,130,246,.7));
  border:1px solid rgba(255,255,255,.18);
}
.spec{
  margin-top: 6px;
  border-top:1px solid var(--c-border);
  padding-top: 12px;
  display:grid;
  grid-template-columns: 120px 1fr;
  gap: 10px;
  color: var(--c-muted);
}
.k{ font-weight:700; }
.v{ color: var(--c-text); }
.empty{ margin: 22px 0; border:1px dashed var(--c-border); border-radius: 18px; padding: 14px; }
.muted{ color: var(--c-muted); }
@media (max-width: 980px){
  .grid{ grid-template-columns: 1fr; }
  .media{ height: 260px; }
}
</style>

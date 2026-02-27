<template>
  <article class="card">
    <RouterLink class="media" :to="`/product/${p.id}`" :style="imgStyle" aria-label="View product">
      <img v-if="imgUrl" class="img" :src="imgUrl" :alt="title" loading="lazy" />
      <div class="badges">
        <span v-for="b in p.badges" :key="b" class="b">{{ t(`badges.${b}`) }}</span>
      </div>
    </RouterLink>

    <div class="body">
      <div class="top">
        <RouterLink class="title" :to="`/product/${p.id}`">{{ title }}</RouterLink>
        <RatingStars :value="p.rating" :count="p.reviewsCount" />
      </div>

      <p class="desc">{{ desc }}</p>

      <div class="row">
        <PriceTag :price="p.price" :salePrice="p.salePrice" />
        <span class="stock" :data-ok="p.stock > 0">
          {{ p.stock > 0 ? t('shop.inStock') : t('shop.outOfStock') }}
        </span>
      </div>

      <div class="row">
        <button class="btn primary" type="button" :disabled="p.stock <= 0" @click="add">
          {{ t('actions.addToCart') }}
        </button>
        <button class="btn" type="button" @click="cmp.toggle(p.id)" :aria-pressed="cmp.has(p.id)" :title="t('nav.compare')">
          {{ cmp.has(p.id) ? '⇄' : '＋' }}
        </button>
        <button class="btn" type="button" @click="wish" :aria-pressed="wishOn">
          {{ wishOn ? '♥' : '♡' }}
        </button>
      </div>
    </div>
  </article>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useCartStore } from '../stores/useCartStore'
import { useWishlistStore } from '../stores/useWishlistStore'
import { useCompareStore } from '../stores/useCompareStore'
import { useUiStore } from '../stores/useUiStore'
import { gradientStyle } from '../utils/gradients'
import { resolveAsset } from '../utils/imageMap'

import RatingStars from './RatingStars.vue'
import PriceTag from './PriceTag.vue'

const props = defineProps({
  p: { type: Object, required: true }
})

const { t, locale } = useI18n()
const cart = useCartStore()
const wishStore = useWishlistStore()
const cmp = useCompareStore()
const ui = useUiStore()

const title = computed(() => (locale.value === 'fa' ? props.p.title.fa : props.p.title.en))
const desc = computed(() => (locale.value === 'fa' ? props.p.description.fa : props.p.description.en))
const imgToken = computed(() => props.p.images?.[0])
const imgUrl = computed(() => resolveAsset(imgToken.value))
const wishOn = computed(() => wishStore.has(props.p.id))

const imgStyle = computed(() => (imgUrl.value ? {} : gradientStyle(imgToken.value)))

function add(){
  if (props.p.stock <= 0) return
  cart.add(props.p.id, 1)
  ui.openCart()
}

function wish(){
  wishStore.toggle(props.p.id)
}
</script>

<style scoped>
.card{
  border:1px solid var(--c-border);
  background: var(--c-card);
  border-radius: 20px;
  overflow:hidden;
  display:flex;
  flex-direction:column;
  box-shadow: 0 18px 60px rgba(0,0,0,.18);
}
.media{
  position:relative;
  height: 160px;
  display:block;
  border-bottom:1px solid var(--c-border);
}

.media .img{width:100%;height:100%;object-fit:cover;display:block;}
.badges{ position:absolute; inset:12px; display:flex; gap:8px; flex-wrap:wrap; }
.b{
  font-size:12px;
  padding:4px 8px;
  border-radius:999px;
  background: color-mix(in srgb, var(--c-bg) 55%, transparent);
  border:1px solid color-mix(in srgb, var(--c-border) 70%, transparent);
}
.body{ padding:14px; display:flex; flex-direction:column; gap:10px; }
.title{ text-decoration:none; color: var(--c-text); font-weight:800; }
.title:hover{ color: color-mix(in srgb, var(--c-accent) 70%, var(--c-text)); }
.desc{ color: var(--c-muted); margin:0; min-height: 38px; }
.top{ display:flex; flex-direction:column; gap:6px; }
.row{ display:flex; align-items:center; justify-content:space-between; gap:10px; }
.stock{ font-size:12px; color: var(--c-muted); }
.stock[data-ok="true"]{ color: color-mix(in srgb, var(--c-success) 70%, var(--c-muted)); }
.btn{
  border:1px solid var(--c-border);
  background: color-mix(in srgb, var(--c-card) 92%, transparent);
  color: var(--c-text);
  padding:10px 12px;
  border-radius: 14px;
  cursor:pointer;
}
.btn:hover{ border-color: color-mix(in srgb, var(--c-accent) 35%, var(--c-border)); }
.btn:disabled{ opacity:.5; cursor:not-allowed; }
.primary{
  flex:1;
  background: radial-gradient(circle at 20% 20%, rgba(20,184,166,.9), rgba(59,130,246,.7));
  border:1px solid rgba(255,255,255,.18);
}
</style>
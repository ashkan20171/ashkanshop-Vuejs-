<template>
  <div class="overlay" v-if="open" @click="close" />
  <aside class="drawer" :data-open="open" aria-label="Cart">
    <div class="head">
      <strong>{{ t('cart.title') }}</strong>
      <button class="icon-btn" type="button" @click="close" aria-label="Close">✕</button>
    </div>

    <div class="content" v-if="rows.length">
      <div class="item" v-for="r in rows" :key="r.p.id">
        <div class="thumb" :style="r.thumb" />
        <div class="meta">
          <div class="name">{{ r.title }}</div>
          <div class="muted"><PriceTag :price="r.p.price" :salePrice="r.p.salePrice" /></div>
          <div class="line">
            <QuantityStepper :modelValue="r.qty" @update:modelValue="(v)=>setQty(r.p.id, v)" />
            <button class="link" type="button" @click="remove(r.p.id)">{{ t('actions.remove') }}</button>
          </div>
        </div>
      </div>

      <div class="coupon">
        <div class="muted">{{ t('shop.coupon') }}</div>
        <div class="coupon-row">
          <input class="input" :placeholder="t('shop.couponHint')" v-model="coupon" />
          <button class="btn" type="button" @click="applyCoupon">{{ t('actions.apply') }}</button>
        </div>
      </div>

      <div class="totals">
        <div class="row"><span class="muted">{{ t('cart.subtotal') }}</span><span>{{ subtotalTxt }}</span></div>
        <div class="row"><span class="muted">{{ t('cart.shipping') }}</span><span>{{ shippingTxt }}</span></div>
        <div class="row"><span class="muted">{{ t('cart.tax') }}</span><span>{{ taxTxt }}</span></div>
        <div class="row total"><span>{{ t('cart.total') }}</span><span>{{ totalTxt }}</span></div>
      </div>

      <div class="actions">
        <RouterLink class="btn primary" to="/checkout" @click="close">{{ t('actions.checkout') }}</RouterLink>
        <RouterLink class="btn" to="/shop" @click="close">{{ t('actions.continueShopping') }}</RouterLink>
      </div>
    </div>

    <div class="empty" v-else>
      <p class="muted">{{ t('cart.empty') }}</p>
      <RouterLink class="btn" to="/shop" @click="close">{{ t('nav.shop') }}</RouterLink>
    </div>
  </aside>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useCartStore } from '../stores/useCartStore'
import { useProductsStore } from '../stores/useProductsStore'
import { useUiStore } from '../stores/useUiStore'
import { gradientStyle } from '../utils/gradients'
import { resolveAsset } from '../utils/imageMap'
import { formatMoney } from '../utils/money'

import PriceTag from './PriceTag.vue'
import QuantityStepper from './QuantityStepper.vue'

const { t, locale } = useI18n()
const cart = useCartStore()
const products = useProductsStore()
const ui = useUiStore()

const open = computed(() => ui.cartOpen)

function close(){ ui.closeCart() }

const rows = computed(() => cart.items
  .map(it => ({
    p: products.byId(it.id),
    qty: it.qty
  }))
  .filter(x => !!x.p)
  .map(x => ({
    ...x,
    title: locale.value === 'fa' ? x.p.title.fa : x.p.title.en,
    thumbToken: x.p.images?.[0],
    thumbUrl: resolveAsset(x.p.images?.[0]),
    thumbStyle: resolveAsset(x.p.images?.[0]) ? {} : gradientStyle(x.p.images?.[0])
  }))
)

function unitPrice(p){
  return typeof p.salePrice === 'number' ? p.salePrice : p.price
}

const subtotal = computed(() => rows.value.reduce((s, r) => s + unitPrice(r.p) * r.qty, 0))
const shipping = computed(() => (subtotal.value >= 50 ? 0 : (rows.value.length ? 4.9 : 0)))
const tax = computed(() => (rows.value.length ? subtotal.value * 0.07 : 0))

const discount = computed(() => {
  const code = cart.coupon.trim().toUpperCase()
  if (code === 'ASHKAN10') return subtotal.value * 0.10
  return 0
})

const total = computed(() => Math.max(0, subtotal.value + shipping.value + tax.value - discount.value))

const subtotalTxt = computed(() => formatMoney(subtotal.value, locale.value))
const shippingTxt = computed(() => formatMoney(shipping.value, locale.value))
const taxTxt = computed(() => formatMoney(tax.value, locale.value))
const totalTxt = computed(() => formatMoney(total.value, locale.value))

function remove(id){ cart.remove(id) }
function setQty(id, v){ cart.setQty(id, v) }

const coupon = ref(cart.coupon)
watch(() => cart.coupon, (v) => { coupon.value = v })

function applyCoupon(){
  cart.setCoupon(coupon.value)
}
</script>

<style scoped>
.overlay{
  position:fixed;
  inset:0;
  background: rgba(0,0,0,.45);
  z-index:70;
}
.drawer{
  position:fixed;
  inset-block:0;
  inset-inline-end:0;
  width:min(420px, 92vw);
  background: var(--c-bg);
  border-inline-start:1px solid var(--c-border);
  transform: translateX(110%);
  transition: transform .2s ease;
  z-index:75;
  display:flex;
  flex-direction:column;
}
:root[dir="rtl"] .drawer{ transform: translateX(-110%); }
.drawer[data-open="true"]{ transform: translateX(0); }
.head{
  display:flex;
  align-items:center;
  justify-content:space-between;
  padding:14px;
  border-bottom:1px solid var(--c-border);
}
.content{ padding:14px; overflow:auto; display:flex; flex-direction:column; gap:14px; }
.item{ display:flex; gap:12px; border:1px solid var(--c-border); background: var(--c-card); border-radius:18px; padding:10px; }
.thumb{ width:76px; height:76px; border-radius:16px; border:1px solid var(--c-border); }

.thumb .img{width:100%;height:100%;object-fit:cover;display:block;border-radius:inherit;}
.meta{ flex:1; display:flex; flex-direction:column; gap:8px; }
.name{ font-weight:800; }
.line{ display:flex; align-items:center; justify-content:space-between; gap:10px; }
.link{ background:none; border:none; color: var(--c-muted); cursor:pointer; }
.link:hover{ color: var(--c-text); }
.coupon{ border:1px solid var(--c-border); background: var(--c-card); border-radius:18px; padding:12px; display:flex; flex-direction:column; gap:10px; }
.coupon-row{ display:flex; gap:10px; }
.input{ flex:1; height:40px; border-radius:14px; border:1px solid var(--c-border); background: color-mix(in srgb, var(--c-bg) 30%, var(--c-card)); color: var(--c-text); padding:0 12px; }
.totals{ border:1px solid var(--c-border); background: var(--c-card); border-radius:18px; padding:12px; display:flex; flex-direction:column; gap:10px; }
.row{ display:flex; justify-content:space-between; gap:10px; }
.total{ font-weight:900; }
.actions{ display:flex; gap:10px; }
.btn{
  display:inline-flex;
  align-items:center;
  justify-content:center;
  text-decoration:none;
  border:1px solid var(--c-border);
  background: color-mix(in srgb, var(--c-card) 92%, transparent);
  color: var(--c-text);
  padding:12px 14px;
  border-radius: 16px;
  cursor:pointer;
  flex:1;
}
.primary{
  background: radial-gradient(circle at 20% 20%, rgba(20,184,166,.9), rgba(59,130,246,.7));
  border:1px solid rgba(255,255,255,.18);
}
.empty{ padding:18px; display:flex; flex-direction:column; gap:12px; }
.muted{ color: var(--c-muted); }
</style>

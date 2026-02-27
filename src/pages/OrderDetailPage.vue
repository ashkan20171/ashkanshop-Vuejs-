<template>
  <section class="container">
    <div class="head">
      <h1>{{ isFa ? 'جزئیات سفارش' : 'Order details' }}</h1>
      <p class="muted">{{ isFa ? 'کد سفارش:' : 'Order id:' }} <span class="mono">{{ id }}</span></p>
    </div>

    <div v-if="!order" class="empty">
      <p class="muted">{{ isFa ? 'سفارشی پیدا نشد.' : 'Order not found.' }}</p>
      <RouterLink class="btn primary" to="/orders">{{ t('nav.orders') }}</RouterLink>
    </div>

    <div v-else class="grid">
      <div class="panel">
        <h3>{{ isFa ? 'آیتم‌ها' : 'Items' }}</h3>

        <div class="line" v-for="it in order.items" :key="it.id">
          <div>
            <p class="name">{{ titleOf(it.product) }}</p>
            <p class="muted small">{{ isFa ? 'تعداد' : 'Qty' }}: {{ it.qty }}</p>
          </div>
          <div class="right">
            <p class="price">{{ formatMoney(it.lineTotal, locale.value) }}</p>
          </div>
        </div>
      </div>

      <aside class="panel">
        <h3>{{ isFa ? 'خلاصه' : 'Summary' }}</h3>
        <div class="sum">
          <div class="r"><span>{{ isFa ? 'جمع جزء' : 'Subtotal' }}</span><span>{{ formatMoney(order.subtotal, locale.value) }}</span></div>
          <div class="r"><span>{{ isFa ? 'ارسال' : 'Shipping' }}</span><span>{{ formatMoney(order.shipping, locale.value) }}</span></div>
          <div class="r"><span>{{ isFa ? 'مالیات' : 'Tax' }}</span><span>{{ formatMoney(order.tax, locale.value) }}</span></div>
          <div class="r" v-if="order.discount"><span>{{ isFa ? 'تخفیف' : 'Discount' }}</span><span>-{{ formatMoney(order.discount, locale.value) }}</span></div>
          <div class="hr"></div>
          <div class="r total"><span>{{ isFa ? 'مبلغ نهایی' : 'Total' }}</span><span>{{ formatMoney(order.total, locale.value) }}</span></div>
          <p class="muted small">{{ isFa ? 'وضعیت:' : 'Status:' }} {{ order.status }}</p>
        </div>

        <div class="actions">
          <RouterLink class="btn" :to="`/invoice/${id}`">{{ isFa ? 'فاکتور' : 'Invoice' }}</RouterLink>
          <RouterLink class="btn" to="/shop">{{ t('nav.shop') }}</RouterLink>
        </div>
      </aside>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useOrdersStore } from '../stores/useOrdersStore'
import { formatMoney } from '../utils/money'

const { t, locale } = useI18n()
const isFa = computed(() => locale.value === 'fa')

const route = useRoute()
const id = computed(() => String(route.params.id || ''))

const os = useOrdersStore()
const order = computed(() => os.byId(id.value))

function titleOf(p) {
  if (!p) return isFa.value ? 'محصول' : 'Product'
  return locale.value === 'fa' ? (p.title?.fa || 'محصول') : (p.title?.en || 'Product')
}
</script>

<style scoped>
.head{ margin: 10px 0 14px; }
.grid{ display:grid; gap: 14px; grid-template-columns: 2fr 1fr; align-items:start; }
.panel{ border:1px solid var(--c-border); border-radius: 22px; background: color-mix(in srgb, var(--c-card) 92%, transparent); padding: 14px; }
.line{ display:flex; justify-content:space-between; gap:10px; padding: 10px 0; border-bottom: 1px dashed var(--c-border); }
.line:last-child{ border-bottom: none; }
.name{ margin:0; font-weight:900; }
.right{ text-align:end; }
.price{ margin:0; font-weight:900; }
.small{ font-size: 13px; }
.mono{ font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace; }
.sum .r{ display:flex; justify-content:space-between; gap:10px; padding: 6px 0; }
.hr{ height:1px; background: var(--c-border); margin: 8px 0; }
.total{ font-weight:900; }
.actions{ display:flex; gap:10px; flex-wrap:wrap; margin-top: 12px; }
.btn{ display:inline-flex; margin-top: 0px; padding: 12px 14px; border-radius: 16px; border:1px solid var(--c-border); text-decoration:none; color: var(--c-text); background: color-mix(in srgb, var(--c-card) 85%, transparent); }
.empty{ margin-top: 18px; border:1px dashed var(--c-border); border-radius: 18px; padding: 14px; }
.primary{ display:inline-flex; margin-top: 10px; padding: 12px 14px; border-radius: 16px; border:1px solid rgba(255,255,255,.18); text-decoration:none; color: var(--c-text); background: radial-gradient(circle at 20% 20%, rgba(20,184,166,.9), rgba(59,130,246,.7)); }
@media (max-width: 980px){
  .grid{ grid-template-columns: 1fr; }
}
</style>

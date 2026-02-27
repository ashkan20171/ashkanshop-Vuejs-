<template>
  <section class="container">
    <div class="head no-print">
      <div>
        <h1>{{ isFa ? 'فاکتور' : 'Invoice' }}</h1>
        <p class="muted">{{ isFa ? 'کد سفارش:' : 'Order id:' }} <span class="mono">{{ id }}</span></p>
      </div>
      <div class="headActions">
        <RouterLink class="btn" :to="`/orders/${id}`" v-if="isAuthed">{{ isFa ? 'جزئیات سفارش' : 'Order details' }}</RouterLink>
        <button class="btn primary" type="button" @click="print">{{ isFa ? 'چاپ' : 'Print' }}</button>
      </div>
    </div>

    <div v-if="!order" class="empty">
      <p class="muted">{{ isFa ? 'سفارشی پیدا نشد.' : 'Order not found.' }}</p>
      <RouterLink class="btn" to="/track-order">{{ isFa ? 'پیگیری سفارش' : 'Track order' }}</RouterLink>
    </div>

    <article v-else class="invoice">
      <header class="invHead">
        <div class="brand">
          <div class="mark" aria-hidden="true"></div>
          <div>
            <div class="bName">{{ t('brand') }}</div>
            <div class="muted small">{{ isFa ? 'فاکتور فروش' : 'Sales invoice' }}</div>
          </div>
        </div>
        <div class="meta">
          <div class="kv"><span class="muted">{{ isFa ? 'شماره' : 'Invoice' }}</span><span class="mono">{{ order.id }}</span></div>
          <div class="kv"><span class="muted">{{ isFa ? 'تاریخ' : 'Date' }}</span><span>{{ fmtDate(order.createdAt) }}</span></div>
          <div class="kv"><span class="muted">{{ isFa ? 'وضعیت' : 'Status' }}</span><span>{{ order.status }}</span></div>
        </div>
      </header>

      <section class="cols">
        <div class="box">
          <h3>{{ isFa ? 'مشخصات مشتری' : 'Customer' }}</h3>
          <p class="b">{{ order.customer?.name || '-' }}</p>
          <p class="muted small">{{ order.customer?.email || '-' }}</p>
          <p class="muted small">{{ order.customer?.phone || '-' }}</p>
        </div>

        <div class="box">
          <h3>{{ isFa ? 'آدرس ارسال' : 'Shipping address' }}</h3>
          <p class="b">{{ order.customer?.address || '-' }}</p>
          <p class="muted small">{{ [order.customer?.city, order.customer?.postal].filter(Boolean).join(' • ') || '-' }}</p>
          <p class="muted small">{{ isFa ? 'روش ارسال:' : 'Shipping:' }} {{ order.customer?.shipping || '-' }}</p>
        </div>
      </section>

      <section class="table">
        <div class="thead">
          <span>{{ isFa ? 'محصول' : 'Item' }}</span>
          <span class="center">{{ isFa ? 'تعداد' : 'Qty' }}</span>
          <span class="right">{{ isFa ? 'مبلغ' : 'Amount' }}</span>
        </div>

        <div class="trow" v-for="it in order.items" :key="it.id">
          <span class="b">{{ titleOf(it.product) }}</span>
          <span class="center">{{ it.qty }}</span>
          <span class="right b">{{ formatMoney(it.lineTotal, locale.value) }}</span>
        </div>
      </section>

      <section class="sum">
        <div class="r"><span class="muted">{{ isFa ? 'جمع جزء' : 'Subtotal' }}</span><span>{{ formatMoney(order.subtotal, locale.value) }}</span></div>
        <div class="r"><span class="muted">{{ isFa ? 'ارسال' : 'Shipping' }}</span><span>{{ formatMoney(order.shipping, locale.value) }}</span></div>
        <div class="r"><span class="muted">{{ isFa ? 'مالیات' : 'Tax' }}</span><span>{{ formatMoney(order.tax, locale.value) }}</span></div>
        <div class="r" v-if="order.discount"><span class="muted">{{ isFa ? 'تخفیف' : 'Discount' }}</span><span>-{{ formatMoney(order.discount, locale.value) }}</span></div>
        <div class="hr"></div>
        <div class="r total"><span>{{ isFa ? 'مبلغ نهایی' : 'Total' }}</span><span>{{ formatMoney(order.total, locale.value) }}</span></div>
      </section>

      <footer class="invFoot">
        <p class="muted small">
          {{ isFa
            ? 'این فاکتور در حالت دمو تولید شده است و پس از اتصال به بک‌اند، شماره فاکتور و مالیات دقیق از سرور دریافت می‌شود.'
            : 'This is a demo invoice. After backend integration, invoice numbering and taxes will come from the server.' }}
        </p>
      </footer>
    </article>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useOrdersStore } from '../stores/useOrdersStore'
import { useAuthStore } from '../stores/useAuthStore'
import { formatMoney } from '../utils/money'

const { t, locale } = useI18n()
const isFa = computed(() => locale.value === 'fa')
const route = useRoute()
const id = computed(() => String(route.params.id || ''))

const os = useOrdersStore()
const order = computed(() => os.byId(id.value))

const auth = useAuthStore()
const isAuthed = computed(() => auth.isAuthed)

function titleOf(p) {
  if (!p) return isFa.value ? 'محصول' : 'Product'
  return locale.value === 'fa' ? (p.title?.fa || 'محصول') : (p.title?.en || 'Product')
}

function fmtDate(iso) {
  try {
    const d = new Date(iso)
    return d.toLocaleString(isFa.value ? 'fa-IR' : 'en-US', { year:'numeric', month:'short', day:'2-digit' })
  } catch { return iso || '' }
}

function print() {
  window.print()
}
</script>

<style scoped>
.head{ margin: 10px 0 14px; display:flex; justify-content:space-between; gap:12px; align-items:flex-end; flex-wrap:wrap; }
.mono{ font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace; }
.headActions{ display:flex; gap:10px; flex-wrap:wrap; }
.btn{ display:inline-flex; align-items:center; justify-content:center; padding: 12px 14px; border-radius: 18px; border: 1px solid var(--c-border); background: transparent; color: var(--c-text); text-decoration:none; font-weight: 900; }
.btn.primary{ background: linear-gradient(135deg, rgba(20,184,166,.95), rgba(59,130,246,.85)); border-color: transparent; color: white; }
.empty{ margin-top: 14px; border:1px dashed var(--c-border); border-radius: 18px; padding: 14px; }

.invoice{
  border:1px solid var(--c-border);
  background: white;
  color: #0b1220;
  border-radius: 18px;
  padding: 18px;
}
.invHead{
  display:flex;
  justify-content:space-between;
  gap:14px;
  flex-wrap:wrap;
  border-bottom: 1px solid #e5e7eb;
  padding-bottom: 14px;
  margin-bottom: 14px;
}
.brand{ display:flex; gap:12px; align-items:center; }
.mark{ width:44px; height:44px; border-radius: 16px; background: radial-gradient(circle at 30% 30%, rgba(20,184,166,.9), rgba(59,130,246,.6)); }
.bName{ font-size: 18px; font-weight: 950; }
.small{ font-size: 13px; }
.meta{ min-width: 240px; }
.kv{ display:flex; justify-content:space-between; gap:10px; padding: 4px 0; }
.cols{ display:grid; grid-template-columns: 1fr 1fr; gap: 12px; margin: 14px 0; }
.box{ border: 1px solid #e5e7eb; border-radius: 16px; padding: 12px; }
.box h3{ margin:0 0 8px; font-size: 14px; }
.b{ font-weight: 900; margin: 0; }
.table{ border: 1px solid #e5e7eb; border-radius: 16px; overflow:hidden; }
.thead, .trow{ display:grid; grid-template-columns: 1fr 120px 160px; gap:10px; padding: 10px 12px; }
.thead{ background: #f3f4f6; font-weight: 900; }
.trow{ border-top: 1px solid #e5e7eb; }
.center{ text-align:center; }
.right{ text-align:right; }
.sum{ margin-top: 12px; display:grid; gap: 6px; max-width: 420px; margin-inline-start:auto; }
.sum .r{ display:flex; justify-content:space-between; gap:10px; }
.sum .hr{ height:1px; background:#e5e7eb; margin: 6px 0; }
.sum .total{ font-weight: 950; font-size: 16px; }
.invFoot{ margin-top: 12px; border-top: 1px solid #e5e7eb; padding-top: 10px; }

@media (max-width: 760px){
  .cols{ grid-template-columns:1fr; }
  .thead, .trow{ grid-template-columns: 1fr 90px 120px; }
}

/* Print */
@media print{
  .no-print{ display:none !important; }
  :global(body){ background: white !important; }
  .invoice{ border:none; padding: 0; }
}
</style>

<template>
  <section class="container">
    <div class="head">
      <h1>{{ isFa ? 'پیگیری سفارش' : 'Track your order' }}</h1>
      <p class="muted">
        {{ isFa
          ? 'کد سفارش را وارد کنید تا وضعیت، جزئیات و فاکتور را ببینید.'
          : 'Enter your order id to see status, details, and invoice.' }}
      </p>
    </div>

    <div class="panel">
      <label class="lbl">{{ isFa ? 'کد سفارش' : 'Order ID' }}</label>
      <div class="row">
        <input v-model="orderId" class="input" :placeholder="isFa ? 'مثلاً ord_xxxxx' : 'e.g. ord_xxxxx'" />
        <button class="btn primary" type="button" @click="doFind">{{ isFa ? 'جستجو' : 'Search' }}</button>
      </div>
      <p class="hint muted">
        {{ isFa
          ? 'اگر وارد حساب شده‌اید، می‌توانید از صفحه «سفارش‌ها» هم سفارش‌ها را ببینید.'
          : 'If you are logged in, you can also view orders in the “Orders” page.' }}
      </p>
    </div>

    <div v-if="found" class="grid">
      <div class="panel">
        <h3>{{ isFa ? 'خلاصه سفارش' : 'Order summary' }}</h3>
        <div class="kv">
          <span class="muted">{{ isFa ? 'کد' : 'ID' }}</span><span class="mono">{{ found.id }}</span>
        </div>
        <div class="kv">
          <span class="muted">{{ isFa ? 'وضعیت' : 'Status' }}</span><span>{{ found.status }}</span>
        </div>
        <div class="kv">
          <span class="muted">{{ isFa ? 'تاریخ' : 'Date' }}</span><span>{{ fmtDate(found.createdAt) }}</span>
        </div>
        <div class="kv">
          <span class="muted">{{ isFa ? 'مبلغ نهایی' : 'Total' }}</span><span class="price">{{ formatMoney(found.total, locale.value) }}</span>
        </div>

        <div class="actions">
          <RouterLink class="btn" :to="`/orders/${found.id}`">{{ isFa ? 'جزئیات' : 'Details' }}</RouterLink>
          <RouterLink class="btn primary" :to="`/invoice/${found.id}`">{{ isFa ? 'نمایش فاکتور' : 'View invoice' }}</RouterLink>
        </div>
      </div>

      <aside class="panel">
        <h3>{{ isFa ? 'راهنما' : 'Tips' }}</h3>
        <ul class="muted">
          <li>{{ isFa ? 'برای چاپ فاکتور وارد صفحه فاکتور شوید و «چاپ» را بزنید.' : 'Open invoice and click “Print” to print it.' }}</li>
          <li>{{ isFa ? 'در نسخه بک‌اند، پیامک/ایمیل وضعیت سفارش هم اضافه می‌کنیم.' : 'In backend phase we can add SMS/email status updates.' }}</li>
        </ul>
      </aside>
    </div>

    <div v-else-if="searched" class="empty">
      <p class="muted">{{ isFa ? 'سفارشی با این کد پیدا نشد.' : 'No order found for that id.' }}</p>
      <RouterLink class="btn" to="/contact">{{ isFa ? 'تماس با پشتیبانی' : 'Contact support' }}</RouterLink>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useOrdersStore } from '../stores/useOrdersStore'
import { formatMoney } from '../utils/money'

const { locale } = useI18n()
const isFa = computed(() => locale.value === 'fa')

const route = useRoute()
const os = useOrdersStore()

const orderId = ref(String(route.query.id || ''))
const searched = ref(false)
const found = ref(null)

function doFind() {
  searched.value = true
  const q = orderId.value.trim().toLowerCase()
  if (!q) { found.value = null; return }
  const match = os.orders.find(o => String(o.id).toLowerCase() === q || String(o.id).toLowerCase().includes(q))
  found.value = match || null
}

function fmtDate(iso) {
  try {
    const d = new Date(iso)
    return d.toLocaleString(isFa.value ? 'fa-IR' : 'en-US', { year:'numeric', month:'short', day:'2-digit' })
  } catch { return iso || '' }
}
</script>

<style scoped>
.head{ margin: 10px 0 14px; }
.panel{ border:1px solid var(--c-border); border-radius: 22px; background: color-mix(in srgb, var(--c-card) 92%, transparent); padding: 14px; }
.lbl{ display:block; font-weight:900; margin-bottom: 8px; }
.row{ display:flex; gap:10px; align-items:center; flex-wrap:wrap; }
.input{ flex: 1; min-width: 220px; height: 46px; border-radius: 18px; border:1px solid var(--c-border); background: var(--c-card); padding: 0 12px; color: var(--c-text); }
.hint{ margin: 10px 0 0; }
.grid{ display:grid; grid-template-columns: 2fr 1fr; gap: 14px; margin-top: 14px; align-items:start; }
.kv{ display:flex; justify-content:space-between; gap:10px; padding: 8px 0; border-bottom: 1px dashed var(--c-border); }
.kv:last-child{ border-bottom:none; }
.mono{ font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace; }
.price{ font-weight: 950; }
.actions{ display:flex; gap:10px; flex-wrap:wrap; margin-top: 12px; }
.btn{ display:inline-flex; align-items:center; justify-content:center; padding: 12px 14px; border-radius: 18px; border: 1px solid var(--c-border); background: transparent; color: var(--c-text); text-decoration:none; font-weight: 900; }
.btn.primary{ background: linear-gradient(135deg, rgba(20,184,166,.95), rgba(59,130,246,.85)); border-color: transparent; color: white; }
.empty{ margin-top: 14px; border:1px dashed var(--c-border); border-radius: 18px; padding: 14px; }
@media (max-width: 900px){ .grid{ grid-template-columns:1fr; } }
</style>

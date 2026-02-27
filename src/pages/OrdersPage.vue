<template>
  <section class="container">
    <div class="head">
      <h1>{{ t('orders.title') }}</h1>
      <p class="muted">{{ isFa ? 'لیست سفارش‌های ثبت‌شده در این مرورگر' : 'Orders saved in this browser' }}</p>
    </div>

    <div v-if="!orders.length" class="empty">
      <p class="muted">{{ isFa ? 'هنوز سفارشی ثبت نشده است.' : 'No orders yet.' }}</p>
      <RouterLink class="btn primary" to="/shop">{{ t('nav.shop') }}</RouterLink>
    </div>

    <div v-else class="panel">
      <div class="row headrow">
        <span>{{ isFa ? 'کد سفارش' : 'Order' }}</span>
        <span>{{ isFa ? 'تاریخ' : 'Date' }}</span>
        <span>{{ isFa ? 'مبلغ' : 'Total' }}</span>
        <span>{{ isFa ? 'وضعیت' : 'Status' }}</span>
      </div>

      <RouterLink v-for="o in orders" :key="o.id" class="row item" :to="`/orders/${o.id}`">
        <span class="mono">{{ o.id.slice(-10) }}</span>
        <span>{{ formatDate(o.createdAt) }}</span>
        <span>{{ formatMoney(o.total, locale.value) }}</span>
        <span class="pill">{{ o.status }}</span>
      </RouterLink>

      <div class="actions">
        <button class="btn" type="button" @click="clearAll">{{ isFa ? 'پاک کردن همه' : 'Clear all' }}</button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useOrdersStore } from '../stores/useOrdersStore'
import { formatMoney } from '../utils/money'
import { useToast } from '../composables/useToast'

const { t, locale } = useI18n()
const isFa = computed(() => locale.value === 'fa')
const toast = useToast()

const os = useOrdersStore()
const orders = computed(() => os.orders)

function formatDate(iso) {
  try {
    const d = new Date(iso)
    return new Intl.DateTimeFormat(locale.value === 'fa' ? 'fa-IR' : 'en-US', { dateStyle: 'medium' }).format(d)
  } catch {
    return iso
  }
}

function clearAll() {
  os.clearAll()
  toast.info(isFa.value ? 'پاک شد.' : 'Cleared.')
}
</script>

<style scoped>
.head{ margin: 10px 0 14px; }
.panel{ border:1px solid var(--c-border); border-radius: 22px; background: color-mix(in srgb, var(--c-card) 92%, transparent); padding: 10px; }
.row{ display:grid; grid-template-columns: 1.2fr 1fr 1fr .8fr; gap: 10px; padding: 10px; align-items:center; border-radius: 14px; }
.headrow{ color: var(--c-muted); font-size: 12px; }
.item{ text-decoration:none; color: var(--c-text); border:1px solid var(--c-border); margin-top: 8px; background: color-mix(in srgb, var(--c-card) 86%, transparent); }
.item:hover{ transform: translateY(-1px); }
.mono{ font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace; }
.pill{ display:inline-flex; justify-content:center; padding: 4px 10px; border-radius: 999px; border:1px solid var(--c-border); font-size: 12px; }
.actions{ display:flex; justify-content:flex-end; padding: 10px; }
.btn{ padding: 10px 12px; border-radius: 14px; border:1px solid var(--c-border); cursor:pointer; background: color-mix(in srgb, var(--c-card) 85%, transparent); color: var(--c-text); }
.empty{ margin-top: 18px; border:1px dashed var(--c-border); border-radius: 18px; padding: 14px; }
.primary{ display:inline-flex; margin-top: 10px; padding: 12px 14px; border-radius: 16px; border:1px solid rgba(255,255,255,.18); text-decoration:none; color: var(--c-text); background: radial-gradient(circle at 20% 20%, rgba(20,184,166,.9), rgba(59,130,246,.7)); }
@media (max-width: 760px){
  .row{ grid-template-columns: 1fr; }
}
</style>

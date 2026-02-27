<template>
  <section class="container">
    <div class="box">
      <div class="icon">✓</div>
      <h1>{{ t('checkout.success') }}</h1>
      <p v-if="orderId" class="muted code">{{ isFa ? 'کد سفارش:' : 'Order id:' }} {{ orderId }}</p>
      <p class="muted">{{ isFa ? 'اگر بک‌اند وصل شود، اینجا شماره سفارش و وضعیت پرداخت نمایش داده می‌شود.' : 'With a backend, order number & payment status would appear here.' }}</p>
      <div class="row">
        <RouterLink class="btn primary" to="/shop">{{ t('actions.continueShopping') }}</RouterLink>
        <RouterLink class="btn" v-if="orderId" :to="`/orders/${orderId}`">{{ isFa ? 'مشاهده سفارش' : 'View order' }}</RouterLink>
        <RouterLink class="btn" to="/">{{ t('nav.home') }}</RouterLink>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { t, locale } = useI18n()
const isFa = computed(() => locale.value === 'fa')
</script>

<style scoped>
.box{
  margin: 28px 0;
  border:1px solid var(--c-border);
  background: radial-gradient(circle at 20% 20%, rgba(20,184,166,.18), transparent 55%), var(--c-card);
  border-radius: 26px;
  padding: 22px;
  text-align:center;
}
.icon{
  width:64px; height:64px; border-radius: 22px;
  margin: 0 auto 10px;
  display:flex; align-items:center; justify-content:center;
  background: radial-gradient(circle at 20% 20%, rgba(20,184,166,.9), rgba(59,130,246,.7));
  color:white; font-size: 28px; font-weight:900;
}
.muted{ color: var(--c-muted); max-width: 70ch; margin: 10px auto 0; }
.code{ font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace; }
.row{ display:flex; gap:12px; justify-content:center; flex-wrap:wrap; margin-top: 14px; }
.btn{ display:inline-flex; align-items:center; justify-content:center; text-decoration:none; border:1px solid var(--c-border); background: color-mix(in srgb, var(--c-card) 92%, transparent); color: var(--c-text); padding:12px 16px; border-radius: 18px; }
.primary{ background: radial-gradient(circle at 20% 20%, rgba(20,184,166,.9), rgba(59,130,246,.7)); border:1px solid rgba(255,255,255,.18); }
</style>

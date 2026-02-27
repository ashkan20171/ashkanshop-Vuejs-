<template>
  <section class="container">
    <div class="card hero">
      <h1>{{ isFa ? 'ارسال و مرجوعی' : 'Shipping & Returns' }}</h1>
      <p class="muted">
        {{ isFa ? 'شفاف، ساده، قابل اعتماد — سیاست‌های ارسال و بازگشت کالا.' : 'Clear, simple, reliable — shipping and return policies.' }}
      </p>
    </div>

    <div class="grid">
      <div class="card">
        <h2>{{ isFa ? 'ارسال' : 'Shipping' }}</h2>
        <ul class="list">
          <li>{{ isFa ? 'زمان تحویل: ۲ تا ۴ روز کاری (دمو)' : 'Delivery time: 2–4 business days (demo)' }}</li>
          <li>{{ isFa ? 'ارسال رایگان برای سفارش‌های بالای حداقل مشخص (دمو)' : 'Free shipping for orders above a minimum (demo)' }}</li>
          <li>{{ isFa ? 'بسته‌بندی ایمن و استاندارد' : 'Secure, standard packaging' }}</li>
        </ul>
      </div>

      <div class="card">
        <h2>{{ isFa ? 'مرجوعی' : 'Returns' }}</h2>
        <ul class="list">
          <li>{{ isFa ? 'تا ۷ روز امکان بازگشت' : 'Up to 7 days to return' }}</li>
          <li>{{ isFa ? 'محصول باید سالم و در بسته‌بندی اصلی باشد' : 'Item must be unused and in original packaging' }}</li>
          <li>{{ isFa ? 'بازپرداخت پس از بررسی (دمو)' : 'Refund after inspection (demo)' }}</li>
        </ul>
      </div>

      <div class="card">
        <h2>{{ isFa ? 'پیگیری سفارش' : 'Order tracking' }}</h2>
        <p class="muted">
          {{ isFa ? 'از صفحه سفارش‌ها یا با چت‌بات می‌توانید وضعیت سفارش را چک کنید.' : 'Use Orders page or the bot to check order status.' }}
        </p>
        <div class="actions">
          <router-link class="btn primary" to="/orders">{{ isFa ? 'سفارش‌ها' : 'Orders' }}</router-link>
          <router-link class="btn" to="/contact">{{ isFa ? 'تماس' : 'Contact' }}</router-link>
        </div>
      </div>

      <div class="card">
        <h2>{{ isFa ? 'یادداشت' : 'Note' }}</h2>
        <p class="muted">
          {{ isFa ? 'این صفحه فعلاً دمو است. در بک‌اند، قوانین دقیق و محاسبه هزینه ارسال براساس شهر/وزن اضافه می‌شود.' : 'This page is demo. Backend phase will include real rules and shipping cost calculation.' }}
        </p>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
const { locale } = useI18n()
const isFa = computed(() => locale.value === 'fa')
</script>

<style scoped>
.container { padding: 22px 16px; }
.card {
  border: 1px solid var(--c-border);
  border-radius: 22px;
  background: color-mix(in oklab, var(--c-surface) 92%, transparent);
  box-shadow: 0 14px 40px rgba(0,0,0,.10);
  padding: 18px;
}
.hero h1 { margin: 0 0 8px; font-size: clamp(26px, 4vw, 40px); }
.muted { color: var(--c-muted); }
.grid { margin-top: 14px; display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.list { margin: 10px 0 0; padding-inline-start: 18px; color: var(--c-muted); }
.actions { display: flex; gap: 10px; flex-wrap: wrap; margin-top: 12px; }
.btn {
  border: 1px solid var(--c-border);
  background: transparent;
  border-radius: 14px;
  padding: 10px 12px;
  cursor: pointer;
  font-weight: 800;
}
.primary {
  border-color: color-mix(in oklab, var(--c-cta) 70%, var(--c-border));
  background: linear-gradient(180deg, color-mix(in oklab, var(--c-cta) 85%, transparent), color-mix(in oklab, var(--c-cta) 70%, transparent));
  color: #fff;
}
@media (max-width: 920px) { .grid { grid-template-columns: 1fr; } }
</style>

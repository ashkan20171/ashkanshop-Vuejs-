<template>
  <section class="container">
    <div class="card hero">
      <h1>{{ isFa ? 'قوانین و شرایط استفاده' : 'Terms & Conditions' }}</h1>
      <p class="muted">
        {{ isFa ? 'این متن نمونه است و برای نسخه نهایی باید با مشاور حقوقی تکمیل شود.' : 'This is a sample template. Final version should be reviewed by legal counsel.' }}
      </p>
    </div>

    <div class="card content">
      <h2>{{ isFa ? '۱) استفاده از سرویس' : '1) Using the service' }}</h2>
      <p class="muted">
        {{ isFa ? 'کاربر متعهد است اطلاعات صحیح وارد کند و از سرویس سوءاستفاده نکند.' : 'Users must provide accurate information and not misuse the service.' }}
      </p>

      <h2>{{ isFa ? '۲) قیمت و موجودی' : '2) Pricing & availability' }}</h2>
      <p class="muted">
        {{ isFa ? 'قیمت‌ها ممکن است تغییر کنند و موجودی نهایی در مرحله پرداخت تأیید می‌شود.' : 'Prices may change; availability is confirmed at checkout.' }}
      </p>

      <h2>{{ isFa ? '۳) بازگشت وجه' : '3) Refunds' }}</h2>
      <p class="muted">
        {{ isFa ? 'بازپرداخت پس از بررسی و تأیید شرایط مرجوعی انجام می‌شود.' : 'Refunds are issued after inspection and eligibility confirmation.' }}
      </p>

      <h2>{{ isFa ? '۴) حریم خصوصی' : '4) Privacy' }}</h2>
      <p class="muted">
        {{ isFa ? 'برای جزئیات بیشتر به صفحه حریم خصوصی مراجعه کنید.' : 'For more details, see the privacy page.' }}
      </p>

      <router-link class="link" to="/privacy">{{ isFa ? 'رفتن به حریم خصوصی →' : 'Go to Privacy →' }}</router-link>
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
.content h2 { margin-top: 18px; }
.link { font-weight: 800; color: var(--c-accent); }
</style>

<template>
  <section class="container">
    <div class="card head">
      <h1>{{ isFa ? 'سوالات پرتکرار' : 'FAQ' }}</h1>
      <p class="muted">
        {{ isFa ? 'پاسخ‌های سریع برای سوالات رایج فروشگاه.' : 'Quick answers to common questions.' }}
      </p>

      <div class="search">
        <input v-model="q" class="input" :placeholder="isFa ? 'جستجو…' : 'Search…'" />
      </div>
    </div>

    <div class="grid">
      <div v-for="(item, idx) in filtered" :key="idx" class="card faqItem">
        <details>
          <summary>{{ item.q }}</summary>
          <p class="muted">{{ item.a }}</p>
          <div class="actions">
            <router-link class="link" to="/contact">{{ isFa ? 'هنوز سوال داری؟ تماس' : 'Still need help? Contact' }}</router-link>
            <button class="chip" @click="openChat(item.q)">{{ isFa ? 'بپرس از چت‌بات' : 'Ask the bot' }}</button>
          </div>
        </details>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useChatBotStore } from '../stores/useChatBotStore'

const { locale } = useI18n()
const isFa = computed(() => locale.value === 'fa')
const q = ref('')
const chat = useChatBotStore()

const items = computed(() => ([
  {
    q: isFa.value ? 'ارسال چقدر طول می‌کشد؟' : 'How long does delivery take?',
    a: isFa.value ? 'به‌صورت دمو ۲ تا ۴ روز کاری. در نسخه نهایی براساس شهر/روش ارسال محاسبه می‌شود.' : 'Demo: 2–4 business days. Final version will calculate by city/method.'
  },
  {
    q: isFa.value ? 'آیا ارسال رایگان دارید؟' : 'Do you offer free shipping?',
    a: isFa.value ? 'برای سفارش‌های بالای حداقل مشخص (دمو) ارسال رایگان فعال است.' : 'Free shipping for orders above a minimum (demo).'
  },
  {
    q: isFa.value ? 'شرایط مرجوعی چیست؟' : 'What is your return policy?',
    a: isFa.value ? 'تا ۷ روز، کالا سالم و در بسته‌بندی اصلی باشد (دمو).' : 'Up to 7 days, item unused and in original packaging (demo).'
  },
  {
    q: isFa.value ? 'چطور سفارش را پیگیری کنم؟' : 'How can I track my order?',
    a: isFa.value ? 'از صفحه سفارش‌ها یا با چت‌بات و وارد کردن شماره سفارش.' : 'From Orders page or via the bot using your order id.'
  },
  {
    q: isFa.value ? 'پرداخت آنلاین دارید؟' : 'Do you support online payments?',
    a: isFa.value ? 'فعلاً دمو است؛ در بک‌اند زرین‌پال/Stripe اضافه می‌شود.' : 'Currently demo; backend will add Stripe/local gateways.'
  },
  {
    q: isFa.value ? 'چطور کد تخفیف استفاده کنم؟' : 'How do I use a discount code?',
    a: isFa.value ? 'در سبد خرید، قسمت کوپن. کد نمونه: ASHKAN10.' : 'In cart, under coupon. Sample code: ASHKAN10.'
  }
]))

const filtered = computed(() => {
  const s = q.value.trim().toLowerCase()
  if (!s) return items.value
  return items.value.filter(x => `${x.q} ${x.a}`.toLowerCase().includes(s))
})

function openChat(text) {
  chat.openChat()
  chat.send(text, locale.value)
}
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
.head h1 { margin: 0 0 8px; font-size: clamp(26px, 4vw, 40px); }
.muted { color: var(--c-muted); }
.search { margin-top: 12px; }
.input {
  width: 100%;
  border: 1px solid var(--c-border);
  background: transparent;
  border-radius: 14px;
  padding: 10px 12px;
  outline: none;
}
.grid { margin-top: 14px; display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.faqItem details { padding: 0; }
.faqItem summary { cursor: pointer; font-weight: 800; }
.actions { display: flex; gap: 10px; flex-wrap: wrap; margin-top: 10px; align-items: center; }
.link { font-weight: 800; color: var(--c-accent); }
.chip {
  border: 1px solid var(--c-border);
  background: transparent;
  padding: 8px 10px;
  border-radius: 999px;
  cursor: pointer;
  font-weight: 700;
}
@media (max-width: 920px) { .grid { grid-template-columns: 1fr; } }
</style>

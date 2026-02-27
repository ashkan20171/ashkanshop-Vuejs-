<template>
  <section class="container">
    <Breadcrumbs :items="[{ label: t('checkout.title') }]" />

    <div class="head">
      <h1>{{ t('checkout.title') }}</h1>
      <p class="muted">{{ isFa ? 'پرداخت در این دمو شبیه‌سازی می‌شود (آماده اتصال به بک‌اند).' : 'Payment is simulated (ready to connect to backend).' }}</p>
    </div>

    <div v-if="!rows.length" class="empty">
      <p class="muted">{{ t('cart.empty') }}</p>
      <RouterLink class="btn" to="/shop">{{ t('nav.shop') }}</RouterLink>
    </div>

    <div v-else class="grid">
      <form class="panel" @submit.prevent="onSubmit">
        <div class="stepper" aria-label="checkout steps">
          <button v-for="(s, idx) in steps" :key="s.key"
            class="step"
            type="button"
            :class="{ on: step===idx, done: idx < step }"
            @click="jump(idx)"
          >
            <span class="dot">{{ idx+1 }}</span>
            <span class="lbl">{{ s.label }}</span>
          </button>
        </div>

        <div class="body">
          <!-- Step 1 -->
          <section v-if="step===0" class="block">
            <h3>{{ isFa ? 'اطلاعات مشتری' : 'Customer' }}</h3>
            <div class="two">
              <input class="input" v-model="form.name" :placeholder="isFa ? 'نام و نام خانوادگی' : 'Full name'" required />
              <input class="input" v-model="form.email" type="email" :placeholder="isFa ? 'ایمیل' : 'Email'" required />
            </div>
            <input class="input" v-model="form.phone" :placeholder="isFa ? 'شماره تماس (اختیاری)' : 'Phone (optional)'" />
            <h3 class="mt">{{ isFa ? 'آدرس' : 'Address' }}</h3>
            <input class="input" v-model="form.address" :placeholder="isFa ? 'آدرس' : 'Address'" required />
            <div class="two">
              <input class="input" v-model="form.city" :placeholder="isFa ? 'شهر' : 'City'" required />
              <input class="input" v-model="form.postal" :placeholder="isFa ? 'کدپستی' : 'Postal code'" required />
            </div>
          </section>

          <!-- Step 2 -->
          <section v-else-if="step===1" class="block">
            <h3>{{ t('checkout.shipping') }}</h3>
            <label class="radio">
              <input type="radio" v-model="form.shipping" value="standard" />
              <span>{{ isFa ? 'استاندارد (۳-۵ روز)' : 'Standard (3–5 days)' }}</span>
            </label>
            <label class="radio">
              <input type="radio" v-model="form.shipping" value="express" />
              <span>{{ isFa ? 'اکسپرس (۱-۲ روز)' : 'Express (1–2 days)' }}</span>
            </label>

            <div class="note">
              <span class="muted">{{ isFa ? 'ارسال رایگان برای سفارش‌های بالای ۵۰ واحد.' : 'Free shipping for orders above 50.' }}</span>
            </div>
          </section>

          <!-- Step 3 -->
          <section v-else-if="step===2" class="block">
            <h3>{{ t('checkout.payment') }}</h3>
            <label class="radio">
              <input type="radio" v-model="form.payment" value="card" />
              <span>{{ isFa ? 'کارت بانکی' : 'Card' }}</span>
            </label>
            <label class="radio">
              <input type="radio" v-model="form.payment" value="cod" />
              <span>{{ isFa ? 'پرداخت در محل' : 'Cash on delivery' }}</span>
            </label>

            <div v-if="form.payment==='card'" class="cardbox">
              <div class="two">
                <input class="input" :placeholder="isFa ? 'شماره کارت (دمو)' : 'Card number (demo)'" />
                <input class="input" :placeholder="isFa ? 'تاریخ (MM/YY)' : 'Expiry (MM/YY)'" />
              </div>
              <div class="two">
                <input class="input" :placeholder="isFa ? 'CVV' : 'CVV'" />
                <input class="input" :placeholder="isFa ? 'نام روی کارت' : 'Name on card'" />
              </div>
              <p class="hint">{{ isFa ? 'این بخش صرفاً نمایشی است.' : 'This is UI only.' }}</p>
            </div>
          </section>

          <!-- Step 4 -->
          <section v-else class="block">
            <h3>{{ isFa ? 'بازبینی نهایی' : 'Review' }}</h3>

            <div class="review">
              <div class="r">
                <span class="muted">{{ isFa ? 'مشتری' : 'Customer' }}</span>
                <span>{{ form.name }} • {{ form.email }}</span>
              </div>
              <div class="r">
                <span class="muted">{{ isFa ? 'آدرس' : 'Address' }}</span>
                <span>{{ form.city }} — {{ form.address }}</span>
              </div>
              <div class="r">
                <span class="muted">{{ isFa ? 'ارسال' : 'Shipping' }}</span>
                <span>{{ form.shipping==='express' ? (isFa ? 'اکسپرس' : 'Express') : (isFa ? 'استاندارد' : 'Standard') }}</span>
              </div>
              <div class="r">
                <span class="muted">{{ isFa ? 'پرداخت' : 'Payment' }}</span>
                <span>{{ form.payment==='cod' ? (isFa ? 'در محل' : 'COD') : (isFa ? 'کارت' : 'Card') }}</span>
              </div>
            </div>

            <p class="hint">{{ isFa ? 'کد تخفیف ASHKAN10 = ۱۰٪ تخفیف' : 'Coupon ASHKAN10 = 10% off' }}</p>

            <button class="btn primary" type="submit">{{ t('checkout.placeOrder') }}</button>
          </section>
        </div>

        <div class="nav">
          <button class="btn" type="button" @click="prev" :disabled="step===0">{{ isFa ? 'قبلی' : 'Back' }}</button>
          <button v-if="step<3" class="btn primary" type="button" @click="next">{{ isFa ? 'بعدی' : 'Next' }}</button>
        </div>
      </form>

      <aside class="summary">
        <div class="panel">
          <h3>{{ t('cart.title') }}</h3>
          <div class="line" v-for="r in rows" :key="r.p.id">
            <span class="muted">{{ r.title }} × {{ r.qty }}</span>
            <span>{{ r.lineTotalTxt }}</span>
          </div>

          <div class="hr"></div>
          <div class="line"><span class="muted">{{ t('cart.subtotal') }}</span><span>{{ subtotalTxt }}</span></div>
          <div class="line"><span class="muted">{{ t('cart.shipping') }}</span><span>{{ shippingTxt }}</span></div>
          <div class="line"><span class="muted">{{ t('cart.tax') }}</span><span>{{ taxTxt }}</span></div>
          <div v-if="discount > 0" class="line"><span class="muted">{{ isFa ? 'تخفیف' : 'Discount' }}</span><span>-{{ discountTxt }}</span></div>
          <div class="hr"></div>
          <div class="line total"><span>{{ t('cart.total') }}</span><span>{{ totalTxt }}</span></div>

          <div class="coupon">
            <input class="input" v-model="cart.coupon" :placeholder="isFa ? 'کد تخفیف' : 'Coupon'" />
          </div>
        </div>
      </aside>
    </div>
  </section>
</template>

<script setup>
import { computed, reactive, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import { useCartStore } from '../stores/useCartStore'
import { useProductsStore } from '../stores/useProductsStore'
import { useOrdersStore } from '../stores/useOrdersStore'
import { useAuthStore } from '../stores/useAuthStore'
import { useToast } from '../composables/useToast'
import { formatMoney } from '../utils/money'
import Breadcrumbs from '../components/Breadcrumbs.vue'

const { t, locale } = useI18n()
const isFa = computed(() => locale.value === 'fa')

const router = useRouter()
const cart = useCartStore()
const ps = useProductsStore()
const orders = useOrdersStore()
const auth = useAuthStore()
const toast = useToast()

const steps = computed(() => ([
  { key: 'customer', label: isFa.value ? 'مشتری' : 'Customer' },
  { key: 'shipping', label: isFa.value ? 'ارسال' : 'Shipping' },
  { key: 'payment', label: isFa.value ? 'پرداخت' : 'Payment' },
  { key: 'review', label: isFa.value ? 'تایید' : 'Review' }
]))

const step = ref(0)

function unitPrice(p){ return typeof p.salePrice === 'number' ? p.salePrice : p.price }

const rows = computed(() => cart.items
  .map(it => ({ p: ps.byId(it.id), qty: it.qty }))
  .filter(x => !!x.p)
  .map(x => ({
    ...x,
    title: locale.value === 'fa' ? x.p.title.fa : x.p.title.en,
    lineTotal: unitPrice(x.p) * x.qty,
    lineTotalTxt: formatMoney(unitPrice(x.p) * x.qty, locale.value)
  }))
)

const subtotal = computed(() => rows.value.reduce((s, r) => s + r.lineTotal, 0))
const shipping = computed(() => (subtotal.value >= 50 ? 0 : 4.9))
const tax = computed(() => subtotal.value * 0.07)
const discount = computed(() => cart.coupon.trim().toUpperCase() === 'ASHKAN10' ? subtotal.value * 0.10 : 0)
const total = computed(() => Math.max(0, subtotal.value + shipping.value + tax.value - discount.value))

const subtotalTxt = computed(() => formatMoney(subtotal.value, locale.value))
const shippingTxt = computed(() => formatMoney(shipping.value, locale.value))
const taxTxt = computed(() => formatMoney(tax.value, locale.value))
const discountTxt = computed(() => formatMoney(discount.value, locale.value))
const totalTxt = computed(() => formatMoney(total.value, locale.value))

const form = reactive({
  name: auth.user?.name || '',
  email: auth.user?.email || '',
  phone: '',
  address: '',
  city: '',
  postal: '',
  shipping: 'standard',
  payment: 'card'
})

function validateStep(idx){
  if (idx === 0){
    return !!form.name && !!form.email && !!form.address && !!form.city && !!form.postal
  }
  if (idx === 1) return !!form.shipping
  if (idx === 2) return !!form.payment
  return true
}

function next(){
  if (!validateStep(step.value)){
    toast.error(isFa.value ? 'لطفاً فیلدهای ضروری را کامل کن.' : 'Please fill required fields.')
    return
  }
  step.value = Math.min(3, step.value + 1)
}
function prev(){ step.value = Math.max(0, step.value - 1) }
function jump(idx){
  // only allow going back or to completed steps
  if (idx <= step.value) step.value = idx
}

function onSubmit(){
  if (step.value < 3) return next()

  const order = orders.createOrder({
    customer: { ...form },
    items: rows.value.map(r => ({
      id: r.p.id,
      qty: r.qty,
      product: r.p,
      lineTotal: r.lineTotal
    })),
    subtotal: subtotal.value,
    shipping: shipping.value,
    tax: tax.value,
    discount: discount.value,
    total: total.value
  })

  cart.clear()
  toast.success(isFa.value ? 'سفارش ثبت شد.' : 'Order placed.')
  router.push({ path: '/order/success', query: { id: order.id } })
}
</script>

<style scoped>
.head{ margin: 18px 0 10px; }
.muted{ color: var(--c-muted); margin: 6px 0 0; }
.grid{ display:grid; grid-template-columns: 1.2fr .8fr; gap: 14px; margin-top: 14px; align-items:start; }
.panel{ border:1px solid var(--c-border); background: var(--c-card); border-radius: 22px; padding: 16px; }
.two{ display:grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.input{ width:100%; height: 42px; border-radius: 16px; border:1px solid var(--c-border); background: color-mix(in srgb, var(--c-bg) 30%, var(--c-card)); color: var(--c-text); padding:0 12px; margin-top: 10px; }
.radio{ display:flex; align-items:center; gap:10px; color: var(--c-muted); padding: 10px 0 0; }
.btn{ display:inline-flex; align-items:center; justify-content:center; border:1px solid var(--c-border); background: color-mix(in srgb, var(--c-card) 92%, transparent); color: var(--c-text); padding:12px 16px; border-radius: 18px; cursor:pointer; text-decoration:none; }
.primary{ background: radial-gradient(circle at 20% 20%, rgba(20,184,166,.9), rgba(59,130,246,.7)); border:1px solid rgba(255,255,255,.18); }
.empty{ margin-top: 14px; border:1px dashed var(--c-border); border-radius: 18px; padding: 14px; }
.hr{ height:1px; background: var(--c-border); margin: 12px 0; }
.line{ display:flex; align-items:center; justify-content:space-between; gap: 10px; padding: 6px 0; }
.total{ font-weight: 900; font-size: 18px; }
.coupon{ margin-top: 10px; }
.stepper{ display:flex; gap: 8px; flex-wrap: wrap; margin-bottom: 12px; }
.step{
  display:flex; align-items:center; gap: 10px;
  border:1px solid var(--c-border);
  background: color-mix(in srgb, var(--c-bg) 20%, var(--c-card));
  border-radius: 18px;
  padding: 8px 10px;
  cursor:pointer;
}
.step.on{ background: radial-gradient(circle at 20% 20%, rgba(20,184,166,.30), rgba(59,130,246,.16)); }
.step.done{ opacity: .9; }
.dot{
  width: 26px; height: 26px; border-radius: 12px;
  display:flex; align-items:center; justify-content:center;
  background: color-mix(in srgb, var(--c-card) 70%, transparent);
  border:1px solid var(--c-border);
  font-weight: 800;
}
.lbl{ font-size: 13px; color: var(--c-muted); }
.body{ margin-top: 8px; }
.block h3{ margin-top: 0; }
.mt{ margin-top: 14px; }
.note{ margin-top: 12px; border:1px dashed var(--c-border); border-radius: 18px; padding: 10px 12px; }
.cardbox{ margin-top: 12px; border:1px solid var(--c-border); border-radius: 18px; padding: 12px; background: color-mix(in srgb, var(--c-bg) 20%, var(--c-card)); }
.hint{ margin: 10px 0 0; color: var(--c-muted); font-size: 12px; }
.nav{ display:flex; justify-content:space-between; gap: 10px; margin-top: 12px; }
.review{ border:1px solid var(--c-border); border-radius: 18px; padding: 12px; background: color-mix(in srgb, var(--c-bg) 20%, var(--c-card)); display:flex; flex-direction:column; gap: 10px; }
.r{ display:flex; justify-content:space-between; gap: 10px; flex-wrap:wrap; }
@media (max-width: 980px){ .grid{ grid-template-columns: 1fr; } }
</style>

<template>
  <section class="hero">
    <div class="container grid">
      <div class="copy">
        <h1 class="h1">{{ isFa ? 'خرید آنلاین لوکس و سریع' : 'Premium, fast online shopping' }}</h1>
        <p class="sub">
          {{ isFa ? 'طراحی تمیز، تجربه کاربری حرفه‌ای، و مسیر خرید ساده.' : 'Clean design, pro UX, and a smooth checkout flow.' }}
        </p>
        <div class="cta">
          <RouterLink class="btn primary" to="/shop">{{ isFa ? 'ورود به فروشگاه' : 'Shop now' }}</RouterLink>
          <RouterLink class="btn" to="/about">{{ isFa ? 'درباره برند' : 'About' }}</RouterLink>
        </div>
        <div class="trust">
          <div class="chip">{{ isFa ? 'پرداخت امن' : 'Secure payments' }}</div>
          <div class="chip">{{ isFa ? 'ارسال سریع' : 'Fast shipping' }}</div>
          <div class="chip">{{ isFa ? 'پشتیبانی' : 'Support' }}</div>
        </div>
      </div>

      <div class="showcase" aria-hidden="true">
        <div class="glass"></div>
        <img class="heroImg" :src="heroUrl" alt="" loading="lazy" />
      </div>
    </div>
  </section>

  <section class="container">
    <div class="section-head">
      <h2>{{ isFa ? 'محصولات ویژه' : 'Featured products' }}</h2>
      <RouterLink class="link" to="/shop">{{ isFa ? 'مشاهده همه' : 'View all' }}</RouterLink>
    </div>

    <div class="grid-products">
      <ProductCard v-for="p in featured" :key="p.id" :p="p" />
    </div>

    <div class="note">
      <strong>{{ t('shop.freeShipping') }}</strong>
      <span class="muted">{{ isFa ? 'این پروژه دمو است و داده‌ها نمونه هستند.' : 'Demo project: sample data.' }}</span>
    </div>
  </section>
</template>

<script setup>

import { computed } from 'vue'
import { resolveAsset } from '../utils/imageMap'
import { useI18n } from 'vue-i18n'
import { useProductsStore } from '../stores/useProductsStore'
import ProductCard from '../components/ProductCard.vue'

const { t, locale } = useI18n()
const heroUrl = resolveAsset('ui:hero')

const isFa = computed(() => locale.value === 'fa')

const ps = useProductsStore()
const featured = computed(() => ps.products.slice(0, 4))

</script>

<style scoped>
.hero{
  padding: 34px 0 10px;
}
.grid{
  display:grid;
  grid-template-columns: 1.2fr .8fr;
  gap: 18px;
  align-items: stretch;
}
.copy{
  border:1px solid var(--c-border);
  background: radial-gradient(circle at 20% 10%, rgba(20,184,166,.18), transparent 50%),
              radial-gradient(circle at 80% 20%, rgba(59,130,246,.18), transparent 45%),
              var(--c-card);
  border-radius: 26px;
  padding: 22px;
  box-shadow: 0 22px 90px rgba(0,0,0,.18);
}
.h1{ font-size: clamp(28px, 4vw, 44px); margin:0; }
.sub{ color: var(--c-muted); font-size: 16px; margin:10px 0 0; max-width: 56ch; }
.cta{ display:flex; gap:12px; margin-top: 16px; flex-wrap:wrap; }
.btn{
  display:inline-flex;
  align-items:center;
  justify-content:center;
  text-decoration:none;
  border:1px solid var(--c-border);
  background: color-mix(in srgb, var(--c-card) 92%, transparent);
  color: var(--c-text);
  padding:12px 16px;
  border-radius: 18px;
}
.primary{
  background: radial-gradient(circle at 20% 20%, rgba(20,184,166,.9), rgba(59,130,246,.7));
  border:1px solid rgba(255,255,255,.18);
}
.trust{ display:flex; gap:10px; flex-wrap:wrap; margin-top: 16px; }
.chip{
  padding:8px 10px;
  border-radius: 999px;
  border:1px solid var(--c-border);
  background: color-mix(in srgb, var(--c-bg) 25%, var(--c-card));
  color: var(--c-muted);
}
.showcase{
  border:1px solid var(--c-border);
  background: radial-gradient(circle at 30% 30%, rgba(20,184,166,.25), transparent 45%),
              radial-gradient(circle at 70% 60%, rgba(59,130,246,.18), transparent 50%),
              var(--c-card);
  border-radius: 26px;
  padding: 22px;
  position:relative;
  overflow:hidden;
}

.heroImg{width:100%;height:100%;object-fit:cover;border-radius:24px;box-shadow:0 18px 50px rgba(0,0,0,.35);}
.glass{
  position:absolute;
  inset:-30px;
  background: linear-gradient(135deg, rgba(255,255,255,.12), transparent 45%);
  transform: rotate(10deg);
}
.card{
  height: 90px;
  border-radius: 18px;
  border:1px solid var(--c-border);
  background: color-mix(in srgb, var(--c-bg) 18%, var(--c-card));
  margin-bottom: 12px;
}
.section-head{ display:flex; align-items:baseline; justify-content:space-between; gap:12px; margin:22px 0 12px; }
.link{ color: var(--c-muted); text-decoration:none; }
.link:hover{ color: var(--c-text); }
.grid-products{ display:grid; grid-template-columns: repeat(4, 1fr); gap: 14px; }
.note{ margin-top: 16px; border:1px solid var(--c-border); background: var(--c-card); border-radius: 18px; padding: 12px; display:flex; flex-direction:column; gap:6px; }
.muted{ color: var(--c-muted); }
@media (max-width: 980px){
  .grid{ grid-template-columns: 1fr; }
  .grid-products{ grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 520px){
  .grid-products{ grid-template-columns: 1fr; }
}
</style>

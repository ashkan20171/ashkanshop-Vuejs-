<template>
  <section class="container">
    <div class="card hero">
      <div class="heroText">
        <h1>{{ isFa ? 'درباره Ashkan' : 'About Ashkan' }}</h1>
        <p class="muted">
          {{
            isFa
              ? 'Ashkan یک فروشگاه آنلاین مدرن و مینیمال است که با تمرکز روی تجربه کاربری، سرعت، و اعتماد ساخته شده؛ آماده برای اتصال به بک‌اند و توسعه در مقیاس واقعی.'
              : 'Ashkan is a modern, minimal e-commerce storefront built around UX, speed, and trust—ready for backend integration and real-world scaling.'
          }}
        </p>

        <div class="ctaRow">
          <RouterLink class="btn primary" to="/shop">
            {{ isFa ? 'رفتن به فروشگاه' : 'Go to Shop' }}
          </RouterLink>
          <RouterLink class="btn" to="/contact">
            {{ isFa ? 'ارتباط با ما' : 'Contact us' }}
          </RouterLink>
        </div>

        <div class="badges">
          <span class="badge">{{ isFa ? 'دو زبانه (FA/EN)' : 'Bilingual (FA/EN)' }}</span>
          <span class="badge">{{ isFa ? 'RTL/LTR واقعی' : 'True RTL/LTR' }}</span>
          <span class="badge">{{ isFa ? 'Dark / Light' : 'Dark / Light' }}</span>
          <span class="badge">{{ isFa ? 'Backend-Ready' : 'Backend-Ready' }}</span>
        </div>
      </div>

      <div class="heroArt" aria-hidden="true">
        <div class="orb o1"></div>
        <div class="orb o2"></div>
        <div class="orb o3"></div>
        <div class="glass"></div>
      </div>
    </div>

    <div class="grid2">
      <div class="card">
        <h2 class="h2">{{ isFa ? 'ماموریت ما' : 'Our mission' }}</h2>
        <p class="muted">
          {{
            isFa
              ? 'ایجاد یک تجربه خرید ساده، سریع و قابل اعتماد—بدون شلوغی، بدون پیچیدگی، و با تمرکز روی جزئیات.'
              : 'Deliver a simple, fast, and trustworthy shopping experience—no clutter, no complexity, and obsessive attention to detail.'
          }}
        </p>

        <div class="values">
          <div class="value">
            <div class="dot"></div>
            <div>
              <h3>{{ isFa ? 'اعتماد' : 'Trust' }}</h3>
              <p class="muted">
                {{ isFa ? 'شفافیت در قیمت، شرایط، و فرآیند سفارش.' : 'Transparency in pricing, policies, and order flow.' }}
              </p>
            </div>
          </div>
          <div class="value">
            <div class="dot"></div>
            <div>
              <h3>{{ isFa ? 'سرعت' : 'Speed' }}</h3>
              <p class="muted">
                {{
                  isFa
                    ? 'صفحات سبک، تعامل روان، و ساختار آماده اتصال به API.'
                    : 'Light pages, smooth interactions, and an API-ready architecture.'
                }}
              </p>
            </div>
          </div>
          <div class="value">
            <div class="dot"></div>
            <div>
              <h3>{{ isFa ? 'تجربه کاربری' : 'User experience' }}</h3>
              <p class="muted">
                {{
                  isFa
                    ? 'چیدمان تمیز، رنگ‌بندی حرفه‌ای، و دسترسی‌پذیری بهتر.'
                    : 'Clean layout, professional color system, and improved accessibility.'
                }}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div class="card">
        <h2 class="h2">{{ isFa ? 'چرا Ashkan؟' : 'Why Ashkan?' }}</h2>

        <div class="stats">
          <div class="stat">
            <div class="num">24/7</div>
            <div class="label">{{ isFa ? 'پشتیبانی (دمو)' : 'Support (demo)' }}</div>
          </div>
          <div class="stat">
            <div class="num">99%</div>
            <div class="label">{{ isFa ? 'تجربه روان UI' : 'Smooth UI feel' }}</div>
          </div>
          <div class="stat">
            <div class="num">2</div>
            <div class="label">{{ isFa ? 'زبان + RTL/LTR' : 'Languages + RTL/LTR' }}</div>
          </div>
          <div class="stat">
            <div class="num">A+</div>
            <div class="label">{{ isFa ? 'ساختار قابل توسعه' : 'Scalable structure' }}</div>
          </div>
        </div>

        <div class="list">
          <div class="row">
            <span class="tick">✓</span>
            <span class="muted">
              {{
                isFa
                  ? 'سبد خرید، کوپن، محاسبه ارسال/مالیات، و تسویه حساب آماده.'
                  : 'Cart, coupon, shipping/tax calculations, and ready-to-go checkout.'
              }}
            </span>
          </div>
          <div class="row">
            <span class="tick">✓</span>
            <span class="muted">
              {{
                isFa
                  ? 'صفحه محصول با گالری تصویر، پیشنهاد محصولات مشابه (دمو)، و افزودن سریع.'
                  : 'Product page with image gallery, related items (demo), and quick add.'
              }}
            </span>
          </div>
          <div class="row">
            <span class="tick">✓</span>
            <span class="muted">
              {{
                isFa
                  ? 'مسیر خرید کامل: مرور → سبد → پرداخت → ثبت سفارش → تاریخچه سفارش.'
                  : 'Full purchase flow: browse → cart → checkout → order → order history.'
              }}
            </span>
          </div>
        </div>
      </div>
    </div>

    <div class="card">
      <h2 class="h2">{{ isFa ? 'داستان کوتاه' : 'A short story' }}</h2>
      <p class="muted">
        {{
          isFa
            ? 'این پروژه با هدف تبدیل یک قالب ساده به یک فروشگاه واقعی و قابل ارائه در رزومه ساخته شد: UI لوکس، رنگ‌بندی مبتنی بر روانشناسی رنگ (اعتماد/امنیت/دعوت به اقدام)، و کدنویسی تمیز برای توسعه آینده.'
            : 'This project started as a simple template and evolved into a portfolio-grade storefront: luxury UI, color psychology (trust/safety/CTA), and clean code for future growth.'
        }}
      </p>

      <div class="timeline">
        <div class="titem">
          <div class="tbadge">1</div>
          <div>
            <div class="ttitle">{{ isFa ? 'طراحی سیستم UI' : 'UI system' }}</div>
            <div class="muted">
              {{ isFa ? 'کامپوننت‌ها، رنگ‌ها، تایپوگرافی، و حالت تاریک/روشن.' : 'Components, colors, typography, and dark/light mode.' }}
            </div>
          </div>
        </div>
        <div class="titem">
          <div class="tbadge">2</div>
          <div>
            <div class="ttitle">{{ isFa ? 'قابلیت‌های فروشگاهی' : 'E-commerce features' }}</div>
            <div class="muted">
              {{ isFa ? 'فیلتر، سورت، سبد خرید، کوپن، و پرداخت دمو.' : 'Filters, sorting, cart, coupon, and demo checkout.' }}
            </div>
          </div>
        </div>
        <div class="titem">
          <div class="tbadge">3</div>
          <div>
            <div class="ttitle">{{ isFa ? 'آماده اتصال به بک‌اند' : 'Backend-ready' }}</div>
            <div class="muted">
              {{
                isFa
                  ? 'ساختار State و Route ها طوری طراحی شده که با API جایگزین شود.'
                  : 'State and routes are designed to be swapped with real APIs.'
              }}
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="grid2">
      <div class="card">
        <h2 class="h2">{{ isFa ? 'تکنولوژی‌ها' : 'Tech stack' }}</h2>
        <div class="chips">
          <span class="chip">Vue 3</span>
          <span class="chip">Vite</span>
          <span class="chip">Pinia</span>
          <span class="chip">Vue Router</span>
          <span class="chip">Vue I18n</span>
          <span class="chip">{{ isFa ? 'RTL/LTR' : 'RTL/LTR' }}</span>
          <span class="chip">{{ isFa ? 'LocalStorage' : 'LocalStorage' }}</span>
        </div>
        <p class="muted" style="margin-top:10px">
          {{
            isFa
              ? 'در مرحله بعدی با اتصال به ASP.NET Core API، داده‌ها و سفارش‌ها واقعی می‌شوند و بخش ادمین اضافه می‌شود.'
              : 'Next, by connecting to an ASP.NET Core API, products/orders become real and an admin area is introduced.'
          }}
        </p>
      </div>

      <div class="card">
        <h2 class="h2">{{ isFa ? 'قول‌های ما (دمو)' : 'Our promises (demo)' }}</h2>
        <div class="promises">
          <div class="promise">
            <div class="picon">⚡</div>
            <div>
              <div class="pt">{{ isFa ? 'ارسال سریع' : 'Fast shipping' }}</div>
              <div class="muted">{{ isFa ? 'محاسبه هزینه ارسال در سبد.' : 'Shipping cost calculated in cart.' }}</div>
            </div>
          </div>
          <div class="promise">
            <div class="picon">🔒</div>
            <div>
              <div class="pt">{{ isFa ? 'پرداخت امن' : 'Secure checkout' }}</div>
              <div class="muted">{{ isFa ? 'جریان پرداخت آماده اتصال به درگاه.' : 'Checkout flow ready for payment gateway.' }}</div>
            </div>
          </div>
          <div class="promise">
            <div class="picon">💬</div>
            <div>
              <div class="pt">{{ isFa ? 'پشتیبانی' : 'Support' }}</div>
              <div class="muted">{{ isFa ? 'صفحه تماس و پیام‌های Toast.' : 'Contact page + toast feedback.' }}</div>
            </div>
          </div>
        </div>

        <div class="ctaRow" style="margin-top:12px">
          <RouterLink class="btn primary" to="/shop">
            {{ isFa ? 'مشاهده محصولات' : 'Browse products' }}
          </RouterLink>
          <RouterLink class="btn" to="/privacy">
            {{ isFa ? 'حریم خصوصی' : 'Privacy' }}
          </RouterLink>
        </div>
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
.card{
  margin: 18px 0;
  border: 1px solid var(--c-border);
  background: var(--c-card);
  border-radius: 18px;
  padding: 18px;
}
.h2{ margin: 0 0 10px; font-size: 1.1rem; }
.muted{ color: var(--c-muted); line-height: 1.9; }

.grid2{
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: 14px;
}
@media (max-width: 920px){
  .grid2{ grid-template-columns: 1fr; }
}

.hero{
  display: grid;
  grid-template-columns: 1.4fr .9fr;
  gap: 14px;
  overflow: hidden;
  position: relative;
}
@media (max-width: 920px){
  .hero{ grid-template-columns: 1fr; }
  .heroArt{ min-height: 160px; }
}
.heroText h1{ margin: 0 0 10px; font-size: 1.55rem; }
.ctaRow{ display:flex; gap:10px; margin-top: 12px; flex-wrap: wrap; }

.btn{
  display:inline-flex;
  align-items:center;
  justify-content:center;
  height: 40px;
  padding: 0 14px;
  border-radius: 12px;
  border: 1px solid var(--c-border);
  background: transparent;
  color: var(--c-text);
  text-decoration: none;
}
.btn.primary{
  border-color: transparent;
  background: var(--c-accent);
  color: white;
}
.badges{ display:flex; gap:8px; margin-top: 12px; flex-wrap: wrap; }
.badge{
  font-size: .85rem;
  padding: 6px 10px;
  border-radius: 999px;
  border: 1px solid var(--c-border);
  background: rgba(255,255,255,.03);
}

.heroArt{ position: relative; min-height: 220px; }
.glass{
  position:absolute; inset: 16px;
  border-radius: 18px;
  border: 1px solid var(--c-border);
  background: radial-gradient(1200px 400px at 10% 10%, rgba(255,255,255,.10), transparent 60%),
              radial-gradient(900px 300px at 90% 30%, rgba(255,255,255,.06), transparent 55%),
              rgba(255,255,255,.02);
  box-shadow: 0 18px 40px rgba(0,0,0,.20);
}
.orb{
  position:absolute;
  width: 160px; height: 160px;
  border-radius: 999px;
  filter: blur(2px);
  opacity: .9;
}
.o1{ left: -35px; top: 10px; background: radial-gradient(circle at 30% 30%, rgba(0,220,255,.55), rgba(0,180,255,.10) 60%, transparent 70%); }
.o2{ right: -50px; top: 40px; background: radial-gradient(circle at 30% 30%, rgba(255,140,0,.50), rgba(255,140,0,.12) 60%, transparent 70%); }
.o3{ left: 35%; bottom: -55px; background: radial-gradient(circle at 30% 30%, rgba(120,90,255,.45), rgba(120,90,255,.12) 60%, transparent 70%); }

.values{ display:flex; flex-direction: column; gap: 12px; margin-top: 12px; }
.value{ display:flex; gap: 10px; align-items:flex-start; }
.dot{ width:10px; height:10px; border-radius: 99px; background: var(--c-accent); margin-top: 8px; }

.stats{
  display:grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
  margin: 12px 0 10px;
}
@media (max-width: 920px){
  .stats{ grid-template-columns: repeat(2, 1fr); }
}
.stat{
  border: 1px solid var(--c-border);
  border-radius: 14px;
  padding: 12px;
  background: rgba(255,255,255,.02);
}
.num{ font-size: 1.25rem; font-weight: 800; }
.label{ color: var(--c-muted); font-size: .9rem; margin-top: 2px; }

.list{ display:flex; flex-direction: column; gap: 10px; margin-top: 12px; }
.row{ display:flex; gap: 10px; align-items:flex-start; }
.tick{
  width: 22px; height: 22px;
  border-radius: 6px;
  display:flex; align-items:center; justify-content:center;
  background: rgba(0,0,0,.08);
  border: 1px solid var(--c-border);
}

.timeline{
  display:flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 12px;
}
.titem{
  display:flex;
  gap: 10px;
  padding: 12px;
  border: 1px solid var(--c-border);
  border-radius: 14px;
  background: rgba(255,255,255,.02);
}
.tbadge{
  width: 28px; height: 28px;
  border-radius: 10px;
  display:flex; align-items:center; justify-content:center;
  background: var(--c-accent);
  color: #fff;
  font-weight: 800;
}
.ttitle{ font-weight: 800; margin-bottom: 4px; }

.chips{ display:flex; flex-wrap: wrap; gap: 8px; margin-top: 10px; }
.chip{
  border: 1px solid var(--c-border);
  border-radius: 999px;
  padding: 6px 10px;
  font-size: .9rem;
  background: rgba(255,255,255,.02);
}

.promises{ display:flex; flex-direction: column; gap: 12px; margin-top: 10px; }
.promise{ display:flex; gap: 10px; align-items:flex-start; }
.picon{
  width: 34px; height: 34px;
  border-radius: 12px;
  border: 1px solid var(--c-border);
  display:flex; align-items:center; justify-content:center;
  background: rgba(255,255,255,.02);
}
.pt{ font-weight: 800; }
</style>

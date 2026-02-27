<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import BaseCard from './ui/BaseCard.vue'

const { t, locale } = useI18n()

const items = computed(() => {
  const fa = locale.value === 'fa'
  return [
    { icon: '⚡', title: fa ? 'سرعت واقعی' : 'Real speed', desc: fa ? 'Vite + کدنویسی ماژولار = تجربه سریع.' : 'Vite + modular code = snappy UX.' },
    { icon: '🛡️', title: fa ? 'پایه‌ی امنیت و کیفیت' : 'Quality baseline', desc: fa ? 'ساختار قابل توسعه با استانداردهای خوب.' : 'A scalable foundation with solid conventions.' },
    { icon: '🌗', title: fa ? 'Dark/Light' : 'Dark/Light', desc: fa ? 'با ذخیره تنظیمات کاربر.' : 'With persisted user settings.' },
    { icon: '🌍', title: fa ? 'دو زبانه واقعی' : 'True bilingual', desc: fa ? 'RTL/LTR + i18n استاندارد.' : 'RTL/LTR + standard i18n.' },
    { icon: '♿', title: fa ? 'دسترس‌پذیری' : 'Accessibility', desc: fa ? 'Skip link، کنتراست بهتر، ساختار مناسب.' : 'Skip link, better contrast, solid structure.' },
    { icon: '🧩', title: fa ? 'کامپوننت‌های UI' : 'UI components', desc: fa ? 'Button/Card/Input/Toast و…' : 'Button/Card/Input/Toast & more.' },
  ]
})
</script>

<template>
  <section id="features" class="section">
    <div class="container">
      <div class="section__head">
        <h2 class="section__title">{{ t('nav.features', 'Features') }}</h2>
        <p class="section__subtitle">
          {{ t('about.p1') }}
        </p>
      </div>

      <div class="grid">
        <BaseCard v-for="(it,i) in items" :key="i" class="feature">
          <div class="feature__icon" aria-hidden="true">{{ it.icon }}</div>
          <div class="feature__title">{{ it.title }}</div>
          <div class="feature__desc">{{ it.desc }}</div>
        </BaseCard>
      </div>
    </div>
  </section>
</template>

<style scoped>
.section{ padding: 2.8rem 0; }
.section__head{ display:grid; gap:.55rem; margin-bottom: 1.2rem; }
.section__title{ font-size: 1.9rem; letter-spacing:-.03em; }
.section__subtitle{ opacity:.85; max-width: 70ch; }

.grid{ display:grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; }
.feature{ padding: 1.2rem; }
.feature__icon{ font-size: 1.4rem; width: 40px; height:40px; display:grid; place-items:center; border-radius: 14px;
  background: color-mix(in oklab, var(--c-primary) 16%, var(--c-surface) 84%); border:1px solid var(--c-border);
}
.feature__title{ font-weight:900; margin-top:.9rem; }
.feature__desc{ opacity:.82; margin-top:.35rem; }

@media (max-width: 980px){ .grid{ grid-template-columns: 1fr 1fr; } }
@media (max-width: 640px){ .grid{ grid-template-columns: 1fr; } }
</style>

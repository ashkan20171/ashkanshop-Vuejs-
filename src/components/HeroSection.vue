<script setup>
import { useI18n } from 'vue-i18n'
import BaseButton from './ui/BaseButton.vue'

const { t } = useI18n()

function scrollTo(id) {
  const el = document.getElementById(id)
  if (!el) return
  el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
</script>

<template>
  <section class="hero">
    <div class="container hero__inner">
      <div class="hero__copy">
        <div class="hero__badge">Vue + Vite • RTL/LTR • Dark/Light</div>
        <h1 class="hero__title">{{ t('home.title') }}</h1>
        <p class="hero__subtitle">{{ t('home.subtitle') }}</p>

        <div class="hero__actions">
          <BaseButton variant="primary" size="lg" @click="scrollTo('contact')">
            {{ t('actions.getStarted') }}
          </BaseButton>
          <BaseButton variant="secondary" size="lg" @click="scrollTo('features')">
            {{ t('actions.learnMore') }}
          </BaseButton>
        </div>

        <div class="hero__hint">{{ t('home.ctaHint') }}</div>
      </div>

      <div class="hero__visual" aria-hidden="true">
        <div class="orb orb--a" />
        <div class="orb orb--b" />
        <div class="glass">
          <div class="glass__row">
            <div class="dot" /><div class="dot" /><div class="dot" />
          </div>
          <div class="glass__body">
            <div class="bar" /><div class="bar" /><div class="bar bar--short" />
            <div class="grid">
              <div class="cell" v-for="i in 12" :key="i" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero{ padding: 4.2rem 0 2.2rem; }
.hero__inner{ display:grid; grid-template-columns: 1.1fr .9fr; gap: 2rem; align-items:center; }
.hero__badge{
  display:inline-flex; align-items:center;
  padding:.5rem .8rem; border-radius: 999px;
  background: color-mix(in oklab, var(--c-primary) 16%, var(--c-surface) 84%);
  border: 1px solid var(--c-border);
  font-weight:900; letter-spacing:-.01em;
}
.hero__title{ font-size: clamp(2rem, 3.8vw, 3.25rem); letter-spacing:-.04em; margin: .9rem 0 .6rem; }
.hero__subtitle{ font-size: 1.05rem; opacity:.9; max-width: 56ch; }
.hero__actions{ display:flex; gap:.8rem; margin-top: 1.4rem; flex-wrap:wrap; }
.hero__hint{ margin-top: .9rem; opacity:.75; font-weight:700; }

.hero__visual{ position:relative; min-height: 320px; }
.orb{ position:absolute; border-radius: 999px; filter: blur(18px); opacity:.8; }
.orb--a{ width: 210px; height:210px; inset-inline-start: -20px; inset-block-start: 40px; background: color-mix(in oklab, var(--c-primary) 55%, transparent); }
.orb--b{ width: 240px; height:240px; inset-inline-end: -20px; inset-block-end: 10px; background: color-mix(in oklab, var(--c-accent) 60%, transparent); }
.glass{
  position:absolute; inset: 20px 10px;
  border-radius: 24px;
  border: 1px solid color-mix(in oklab, var(--c-border) 75%, transparent);
  background: color-mix(in oklab, var(--c-surface) 75%, transparent);
  backdrop-filter: blur(14px);
  box-shadow: var(--shadow-strong);
  overflow:hidden;
}
.glass__row{ display:flex; gap:.4rem; padding:.8rem 1rem; border-bottom:1px solid color-mix(in oklab, var(--c-border) 70%, transparent); }
.dot{ width:10px; height:10px; border-radius:999px; background: color-mix(in oklab, var(--c-muted) 55%, var(--c-surface) 45%); }
.glass__body{ padding: 1.1rem; }
.bar{ height: 10px; border-radius: 999px; background: color-mix(in oklab, var(--c-primary) 18%, var(--c-surface) 82%); margin-bottom:.75rem; }
.bar--short{ width: 60%; }
.grid{ display:grid; grid-template-columns: repeat(4, 1fr); gap:.6rem; margin-top: 1.1rem; }
.cell{ height: 44px; border-radius: 14px; border:1px solid var(--c-border); background: color-mix(in oklab, var(--c-surface) 92%, var(--c-bg) 8%); }

@media (max-width: 920px){
  .hero__inner{ grid-template-columns: 1fr; }
  .hero__visual{ min-height: 280px; }
}
</style>

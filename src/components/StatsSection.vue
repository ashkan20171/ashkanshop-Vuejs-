<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import BaseCard from './ui/BaseCard.vue'

const { t, locale } = useI18n()
const isFa = computed(() => locale.value === 'fa')

const stats = computed(() => ([
  { value: '90+', label: isFa.value ? 'اسکور سرعت (نمونه)' : 'Speed score (sample)' },
  { value: 'AA', label: isFa.value ? 'کنتراست بهتر' : 'Better contrast' },
  { value: 'RTL/LTR', label: isFa.value ? 'دو زبانه واقعی' : 'True bilingual' },
  { value: '0', label: isFa.value ? 'وابستگی اضافی غیرضروری' : 'Unnecessary deps' },
]))
</script>

<template>
  <section id="stats" class="section">
    <div class="container">
      <div class="head">
        <h2 class="title">{{ t('nav.stats') }}</h2>
        <p class="sub">
          {{ isFa ? 'یک نمای کلی از کیفیت و قابلیت توسعه.' : 'A quick overview of quality and scalability.' }}
        </p>
      </div>

      <div class="grid">
        <BaseCard v-for="(s,i) in stats" :key="i" class="stat">
          <div class="stat__value">{{ s.value }}</div>
          <div class="stat__label">{{ s.label }}</div>
        </BaseCard>
      </div>
    </div>
  </section>
</template>

<style scoped>
.section{ padding: 2.8rem 0; }
.head{ display:grid; gap:.55rem; margin-bottom: 1.1rem; }
.title{ font-size:1.9rem; letter-spacing:-.03em; }
.sub{ opacity:.85; }
.grid{ display:grid; grid-template-columns: repeat(4, 1fr); gap: 1rem; }
.stat{ padding: 1.1rem; text-align:center; }
.stat__value{ font-size:1.9rem; font-weight:1000; letter-spacing:-.04em; }
.stat__label{ opacity:.82; font-weight:800; margin-top:.35rem; }
@media (max-width: 980px){ .grid{ grid-template-columns: 1fr 1fr; } }
@media (max-width: 520px){ .grid{ grid-template-columns: 1fr; } }
</style>

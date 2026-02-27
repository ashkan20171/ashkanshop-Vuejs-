<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import Accordion from '../../components/ui/Accordion.vue'

const { locale } = useI18n()
const isFa = computed(() => locale.value === 'fa')

const items = computed(() => ([
  {
    title: isFa.value ? 'این پروژه چه چیزهایی دارد؟' : 'What’s included in this project?',
    content: isFa.value
      ? 'Routing، i18n، RTL/LTR، Dark/Light، Toast، صفحات استاندارد و یک بلاگ نمونه.'
      : 'Routing, i18n, RTL/LTR, Dark/Light, Toast, standard pages, and a sample blog.',
  },
  {
    title: isFa.value ? 'برای بک‌اند چه می‌شود کرد؟' : 'What about the backend?',
    content: isFa.value
      ? 'در مرحله بعد می‌توانیم API (ASP.NET Core) و ارسال ایمیل واقعی + پنل مدیریت اضافه کنیم.'
      : 'Next step: add an API (ASP.NET Core), real email sending, and an admin panel.',
  },
  {
    title: isFa.value ? 'چطور توسعه‌اش بدهم؟' : 'How do I scale it?',
    content: isFa.value
      ? 'صفحات جدید را در <code>pages</code> بساز و در Router اضافه کن؛ داده‌ها را در <code>data</code> نگه دار.'
      : 'Create pages under <code>pages</code>, add routes, and keep content under <code>data</code>.',
  },
]))
</script>

<template>
  <section class="section">
    <div class="container">
      <div class="head">
        <h2 class="title">{{ isFa ? 'سوالات متداول' : 'FAQ' }}</h2>
        <p class="sub">{{ isFa ? 'برای اینکه پروژه شفاف باشد.' : 'So the project is crystal clear.' }}</p>
      </div>
      <Accordion :items="items" />
    </div>
  </section>
</template>

<style scoped>
.section{ padding: 2.8rem 0; }
.head{ display:grid; gap:.55rem; margin-bottom: 1rem; }
.title{ font-size:1.9rem; letter-spacing:-.03em; }
.sub{ opacity:.85; }
</style>

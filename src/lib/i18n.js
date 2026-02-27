import { reactive, computed, watch } from 'vue';

const STORAGE_KEY = 'site_lang';
const SUPPORTED = ['fa', 'en'];

const messages = {
  fa: {
    brand: 'نام برند',
    nav: { home: 'خانه', features: 'امکانات', stats: 'آمار', testimonials: 'نظرات', contact: 'تماس' },
    hero: {
      kicker: 'ساده، سریع، حرفه‌ای',
      title: 'وب‌سایتی مدرن با طراحی لوکس و کدنویسی تمیز',
      subtitle: 'نسخه‌ی بهبود یافته با دو زبان (فارسی پیش‌فرض) + طراحی واکنش‌گرا + حالت تاریک + دسترسی‌پذیری.',
      primaryCta: 'شروع کنیم',
      secondaryCta: 'تماس با ما'
    },
    features: {
      title: 'امکانات کلیدی',
      items: [
        { title: 'طراحی بر پایه روانشناسی رنگ', desc: 'ترکیب آبی/فیروزه‌ای برای اعتماد، با تاکیدهای گرم برای دعوت به اقدام.' },
        { title: 'کدنویسی تمیز و ماژولار', desc: 'کامپوننت‌های کوچک، قابل نگهداری و قابل توسعه.' },
        { title: 'دو زبانه + RTL/LTR', desc: 'تغییر زبان فوری به همراه تغییر جهت صفحه.' },
        { title: 'بهینه برای موبایل', desc: 'ریسپانسیو واقعی با تایپوگرافی و فاصله‌گذاری استاندارد.' }
      ]
    },
    stats: {
      title: 'اعدادی که مهم‌اند',
      items: [
        { k: '۹۹٫۹٪', v: 'پایداری رابط کاربری' },
        { k: 'A+', v: 'امتیاز دسترسی‌پذیری' },
        { k: '< 1s', v: 'لود اولیه (هدف)' },
        { k: '۲', v: 'زبان'
        }
      ]
    },
    testimonials: {
      title: 'مشتریان چه می‌گویند؟',
      items: [
        { name: 'مینا', role: 'مدیر محصول', quote: 'هم زیباست هم سریع. مهم‌تر از همه: قابل توسعه و مرتب.' },
        { name: 'علی', role: 'توسعه‌دهنده', quote: 'ساختار کامپوننت‌ها تمیزه و اضافه کردن فیچر جدید راحت شده.' },
        { name: 'Sara', role: 'Founder', quote: 'دو زبانه بودن و RTL/LTR عالی پیاده‌سازی شده.' }
      ]
    },
    contact: {
      title: 'ارتباط با ما',
      subtitle: 'فرم زیر نمونه‌ست و می‌تونید بعداً به بک‌اند وصلش کنید.',
      name: 'نام',
      email: 'ایمیل',
      message: 'پیام',
      send: 'ارسال',
      sent: 'پیام شما (دمو) ثبت شد ✅'
    },
    footer: {
      rights: 'تمام حقوق محفوظ است.',
      made: 'ساخته شده با Vue + Vite'
    },
    ui: { dark: 'تاریک', light: 'روشن', lang: 'زبان' }
  },
  en: {
    brand: 'Brand',
    nav: { home: 'Home', features: 'Features', stats: 'Stats', testimonials: 'Testimonials', contact: 'Contact' },
    hero: {
      kicker: 'Simple, fast, polished',
      title: 'A modern site with a premium look and clean code',
      subtitle: 'Improved version with bilingual support (default Persian) + responsive design + dark mode + accessibility.',
      primaryCta: 'Get started',
      secondaryCta: 'Contact us'
    },
    features: {
      title: 'Key features',
      items: [
        { title: 'Color psychology driven', desc: 'Blue/teal for trust, with warm accents for strong CTAs.' },
        { title: 'Clean & modular code', desc: 'Small components that are easy to maintain and extend.' },
        { title: 'Bilingual + RTL/LTR', desc: 'Instant language switching with correct page direction.' },
        { title: 'Mobile-first', desc: 'Truly responsive layout with solid typography and spacing.' }
      ]
    },
    stats: {
      title: 'Numbers that matter',
      items: [
        { k: '99.9%', v: 'UI reliability' },
        { k: 'A+', v: 'Accessibility score' },
        { k: '< 1s', v: 'Initial load (target)' },
        { k: '2', v: 'Languages' }
      ]
    },
    testimonials: {
      title: 'What people say',
      items: [
        { name: 'Mina', role: 'Product Manager', quote: 'Beautiful and fast — and most importantly: maintainable.' },
        { name: 'Ali', role: 'Developer', quote: 'Components are clean; adding features is now straightforward.' },
        { name: 'Sara', role: 'Founder', quote: 'The bilingual RTL/LTR experience is implemented really well.' }
      ]
    },
    contact: {
      title: 'Get in touch',
      subtitle: 'This is a demo form — connect it to your backend later.',
      name: 'Name',
      email: 'Email',
      message: 'Message',
      send: 'Send',
      sent: 'Your message (demo) was sent ✅'
    },
    footer: {
      rights: 'All rights reserved.',
      made: 'Built with Vue + Vite'
    },
    ui: { dark: 'Dark', light: 'Light', lang: 'Language' }
  }
};

const state = reactive({
  lang: (() => {
    const saved = (typeof window !== 'undefined') ? window.localStorage.getItem(STORAGE_KEY) : null;
    return SUPPORTED.includes(saved) ? saved : 'fa';
  })(),
});

export function useI18n() {
  const t = (path) => {
    const parts = String(path).split('.');
    let cur = messages[state.lang];
    for (const p of parts) cur = cur?.[p];
    return cur ?? path;
  };

  const setLang = (lang) => {
    if (!SUPPORTED.includes(lang)) return;
    state.lang = lang;
  };

  const isRtl = computed(() => state.lang === 'fa');

  watch(() => state.lang, (v) => {
    try { window.localStorage.setItem(STORAGE_KEY, v); } catch {}
    // set page direction + lang
    const root = document.documentElement;
    root.setAttribute('lang', v);
    root.setAttribute('dir', v === 'fa' ? 'rtl' : 'ltr');
  }, { immediate: true });

  return { lang: computed(() => state.lang), setLang, t, isRtl, messages };
}

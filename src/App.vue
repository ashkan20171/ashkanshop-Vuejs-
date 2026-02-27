<template>
  <a class="skip" href="#main">Skip to content</a>

  <NavBar />

  <main id="main" class="app-main">
    <router-view />
  </main>

  <SiteFooter />

  <CartDrawer />
  <ToastHost />
  <CompareBar />
    <BackToTop />
  <CookieBanner />
  <ChatBotWidget />
</template>

<script setup>
import { watch, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { setSeo } from './composables/useSeo'

import NavBar from './components/NavBar.vue'
import SiteFooter from './components/SiteFooter.vue'
import CartDrawer from './components/CartDrawer.vue'
import ToastHost from './components/ToastHost.vue'
import CompareBar from './components/CompareBar.vue'
import BackToTop from './components/BackToTop.vue'
import CookieBanner from './components/CookieBanner.vue'
import ChatBotWidget from './components/ChatBotWidget.vue'

const route = useRoute()
const { t, locale } = useI18n()
const isFa = computed(() => locale.value === 'fa')

watch([() => route.fullPath, () => locale.value], () => {
  const appName = t('brand')
  const key = route.meta?.titleKey
  const page = key ? t(key) : ''
  document.title = page ? `${appName} • ${page}` : appName

  const descKey = route.meta?.descKey
  const desc = descKey ? t(descKey) : (isFa.value ? 'فروشگاه آنلاین با تجربه خرید سریع، امن و مدرن.' : 'Modern online shop with fast, secure checkout.')
  setSeo({ title: document.title, description: desc })

  document.documentElement.setAttribute('lang', isFa.value ? 'fa' : 'en')
  document.documentElement.setAttribute('dir', isFa.value ? 'rtl' : 'ltr')
}, { immediate: true })
</script>


<style scoped>
.app-main {
  min-height: 70vh;
}
</style>
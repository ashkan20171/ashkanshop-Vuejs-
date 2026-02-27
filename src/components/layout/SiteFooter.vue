<script setup>
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
const year = new Date().getFullYear()
</script>

<template>
  <footer class="footer">
    <div class="container footer__inner">
      <div class="footer__left">
        <div class="footer__brand">{{ t('appName') }}</div>
        <div class="footer__note">
          © {{ year }} — Built with Vue + clean architecture.
        </div>
      </div>

      <div class="footer__right">
        <RouterLink class="footer__link" to="/privacy">{{ t('nav.privacy') }}</RouterLink>
        <a class="footer__link" href="/#contact">{{ t('nav.contact') }}</a>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer{ padding: 2.2rem 0; border-top:1px solid var(--c-border); background: color-mix(in oklab, var(--c-bg) 92%, var(--c-surface) 8%); }
.footer__inner{ display:flex; align-items:flex-start; justify-content:space-between; gap:1rem; }
.footer__brand{ font-weight:900; }
.footer__note{ opacity:.8; margin-top:.35rem; }
.footer__right{ display:flex; gap:1rem; flex-wrap:wrap; justify-content:flex-end; }
.footer__link{ text-decoration:none; font-weight:800; color: color-mix(in oklab, var(--c-text) 85%, var(--c-muted) 15%); }
.footer__link:hover{ color: var(--c-text); text-decoration: underline; }
@media (max-width:720px){
  .footer__inner{ flex-direction:column; }
  .footer__right{ justify-content:flex-start; }
}
</style>

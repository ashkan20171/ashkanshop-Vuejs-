<template>
  <footer class="footer">
    <div class="container grid">
      <div>
        <div class="brand-row">
          <span class="logo"></span>
          <strong>{{ t('brand') }}</strong>
        </div>
        <p class="muted">{{ t('footer.tagline') }}</p>
        <p class="muted">© {{ year }} — {{ t('footer.rights') }}</p>
      </div>

      <div class="col">
        <h4>{{ isFa ? 'لینک‌ها' : 'Links' }}</h4>
        <RouterLink class="f-link" to="/shop">{{ t('nav.shop') }}</RouterLink>
        <RouterLink class="f-link" to="/privacy">{{ t('nav.privacy') }}</RouterLink>
        <RouterLink class="f-link" to="/terms">{{ t('footer.terms') }}</RouterLink>
        <RouterLink class="f-link" to="/shipping-returns">{{ t('footer.shipping') }}</RouterLink>
      </div>

      <div class="col">
        <h4>{{ isFa ? 'پشتیبانی' : 'Support' }}</h4>
        <RouterLink class="f-link" to="/contact">{{ t('footer.contact') }}</RouterLink>
        <RouterLink class="f-link" to="/faq">{{ t('footer.faq') }}</RouterLink>
        <RouterLink class="f-link" to="/track-order">{{ t('footer.trackOrder') }}</RouterLink>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { t, locale } = useI18n()
const isFa = computed(() => locale.value === 'fa')
const year = new Date().getFullYear()
 
</script>

<style scoped>
.footer{
  border-top:1px solid var(--c-border);
  padding:28px 0;
  margin-top:40px;
  background: color-mix(in srgb, var(--c-bg) 88%, transparent);
}
.grid{
  display:grid;
  grid-template-columns: 2fr 1fr 1fr;
  gap:18px;
}
.brand-row{ display:flex; align-items:center; gap:10px; }
.logo{ width:30px; height:30px; border-radius:12px; background: radial-gradient(circle at 30% 30%, rgba(20,184,166,.9), rgba(59,130,246,.55)); }
.muted{ color:var(--c-muted); margin:10px 0 0; }
.col h4{ margin:0 0 10px; }
.f-link{ display:block; color:var(--c-muted); text-decoration:none; padding:6px 0; }
.f-link:hover{ color:var(--c-text); }
@media (max-width: 820px){
  .grid{ grid-template-columns:1fr; }
}
</style>

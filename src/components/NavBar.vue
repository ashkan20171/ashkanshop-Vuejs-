<template>
  <header class="nav" @click="notifOpen=false">
    <div class="container nav-inner">
      <RouterLink class="brand" to="/">
        <img class="logo" :src="logoUrl" alt="logo" />
        <span>{{ t('brand') }}</span>
      </RouterLink>

      <button class="burger" type="button" @click="open = !open" :aria-label="isFa ? 'منو' : 'Menu'">
        ☰
      </button>

      <nav class="links" :class="{ open }" aria-label="Main">
        <RouterLink to="/" class="link" @click="open=false">{{ t('nav.home') }}</RouterLink>
        <RouterLink to="/shop" class="link" @click="open=false">{{ t('nav.shop') }}</RouterLink>
        <RouterLink to="/categories" class="link" @click="open=false">{{ t('nav.categories') }}</RouterLink>
        <RouterLink to="/compare" class="link" @click="open=false">
          {{ t('nav.compare') }}
          <span v-if="cmp.count" class="badge">{{ cmp.count }}</span>
        </RouterLink>
        <RouterLink to="/wishlist" class="link" @click="open=false">
          {{ t('nav.wishlist') }}
          <span v-if="wl.count" class="badge">{{ wl.count }}</span>
        </RouterLink>
        <RouterLink to="/orders" class="link" v-if="auth.isAuthed" @click="open=false">{{ t('nav.orders') }}</RouterLink>
        <RouterLink to="/track-order" class="link" @click="open=false">{{ t('nav.trackOrder') }}</RouterLink>
        <RouterLink to="/admin" class="link" v-if="auth.isAuthed" @click="open=false">{{ t('nav.admin') }}</RouterLink>
        <RouterLink to="/blog" class="link" @click="open=false">{{ t('nav.blog') }}</RouterLink>
        <RouterLink to="/faq" class="link" @click="open=false">{{ t('nav.faq') }}</RouterLink>
        <RouterLink to="/shipping-returns" class="link" @click="open=false">{{ t('nav.shipping') }}</RouterLink>
        <RouterLink to="/contact" class="link" @click="open=false">{{ t('nav.contact') }}</RouterLink>
        <RouterLink to="/about" class="link" @click="open=false">{{ t('nav.about') }}</RouterLink>
      </nav>

      <div class="actions">
        <NavSearch />
        <LanguageToggle />
        <ThemeToggle />

        <button class="icon" type="button" @click="ui.toggleCart()" :aria-label="t('cart.title')">
          <CartBadge />
        </button>

        <RouterLink v-if="!auth.isAuthed" class="pill" to="/auth/login">{{ t('nav.login') }}</RouterLink>
        <RouterLink v-else class="pill" to="/account">{{ t('nav.account') }}</RouterLink>
      </div>
    </div>
  </header>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { resolveAsset } from '../utils/imageMap'
import { useUiStore } from '../stores/useUiStore'
import { useWishlistStore } from '../stores/useWishlistStore'
import { useAuthStore } from '../stores/useAuthStore'
import { useCompareStore } from '../stores/useCompareStore'

import LanguageToggle from './LanguageToggle.vue'
import ThemeToggle from './ThemeToggle.vue'
import CartBadge from './CartBadge.vue'
import NavSearch from './NavSearch.vue'

const { t, locale } = useI18n()
const logoUrl = resolveAsset('ui:logo')
const isFa = computed(() => locale.value === 'fa')

const ui = useUiStore()
const wl = useWishlistStore()
const auth = useAuthStore()
const cmp = useCompareStore()
const open = ref(false)
</script>


<style scoped>
.nav{ position: sticky; top: 0; z-index: 30; backdrop-filter: blur(12px); background: color-mix(in srgb, var(--c-bg) 70%, transparent); border-bottom: 1px solid var(--c-border); }
.nav-inner{ display:flex; align-items:center; gap: 12px; padding: 12px 0; }
.brand{ display:flex; align-items:center; gap: 10px; text-decoration:none; color: var(--c-text); font-weight: 900; letter-spacing: .2px; }
.logo{width:32px;height:32px;border-radius:10px;display:block;object-fit:cover;}
.links{ display:flex; gap: 10px; align-items:center; margin-inline-start: 10px; }
.link{ text-decoration:none; color: var(--c-muted); font-weight: 700; padding: 8px 10px; border-radius: 12px; border:1px solid transparent; }
.link.router-link-active{ color: var(--c-text); border-color: var(--c-border); background: color-mix(in srgb, var(--c-card) 70%, transparent); }
.dot{ margin-inline-start: 8px; font-size: 12px; padding: 2px 8px; border-radius: 999px; border:1px solid var(--c-border); }
.badge{ margin-inline-start: 6px; padding: 2px 8px; border-radius: 999px; border:1px solid var(--c-border); font-size: 12px; color: var(--c-text); }
.actions{ margin-inline-start:auto; display:flex; align-items:center; gap: 10px; }
.icon{ border:1px solid var(--c-border); background: color-mix(in srgb, var(--c-card) 80%, transparent); color: var(--c-text); border-radius: 14px; padding: 8px 10px; cursor:pointer; }
.pill{ text-decoration:none; padding: 8px 12px; border-radius: 999px; border:1px solid var(--c-border); color: var(--c-text); font-weight: 800; background: color-mix(in srgb, var(--c-card) 86%, transparent); }
.burger{ display:none; margin-inline-start: auto; border:1px solid var(--c-border); background: color-mix(in srgb, var(--c-card) 80%, transparent); color: var(--c-text); border-radius: 14px; padding: 8px 10px; cursor:pointer; }
@media (max-width: 980px){
  .burger{ display:inline-flex; }
  .links{ position: absolute; top: 62px; inset-inline: 12px; display:none; flex-direction:column; align-items:stretch; padding: 10px; border:1px solid var(--c-border); border-radius: 18px; background: color-mix(in srgb, var(--c-bg) 85%, transparent); }
  .links.open{ display:flex; }
}

.notif{ position: relative; }
.nb{ margin-inline-start: 6px; font-size: 12px; padding: 0 7px; border-radius: 999px; border:1px solid var(--c-border); background: color-mix(in srgb, var(--c-accent) 22%, transparent); }
.notif-panel{
  position:absolute;
  top: 46px;
  inset-inline-end: 0;
  width: min(360px, 92vw);
  border:1px solid var(--c-border);
  border-radius: 18px;
  background: color-mix(in srgb, var(--c-bg) 85%, transparent);
  backdrop-filter: blur(12px);
  box-shadow: 0 24px 80px rgba(0,0,0,.35);
  overflow:hidden;
}
.np-head{ display:flex; align-items:center; justify-content:space-between; gap: 10px; padding: 12px; border-bottom:1px solid var(--c-border); }
.mini{ border:1px solid var(--c-border); background: transparent; color: var(--c-text); padding: 6px 10px; border-radius: 12px; cursor:pointer; }
.np-empty{ padding: 14px; color: var(--c-muted); }
.np-list{ max-height: 360px; overflow:auto; }
.np-item{
  width:100%;
  text-align: start;
  border:0;
  border-bottom:1px solid var(--c-border);
  background: transparent;
  color: var(--c-text);
  padding: 12px;
  cursor:pointer;
}
.np-item:hover{ background: color-mix(in srgb, var(--c-card) 70%, transparent); }
.np-title{ display:flex; align-items:center; gap: 8px; font-weight: 800; }
.np-body{ margin-top: 6px; color: var(--c-muted); font-size: 13px; line-height: 1.5; }
</style>
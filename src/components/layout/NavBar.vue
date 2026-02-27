<script setup>
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'
import BaseButton from '../ui/BaseButton.vue'
import LanguageToggle from '../LanguageToggle.vue'
import ThemeToggle from '../ThemeToggle.vue'

const { t } = useI18n()
const route = useRoute()
const open = ref(false)

const links = [
  { to: '/', key: 'nav.home' },
  { to: '/about', key: 'nav.about' },
  { to: '/blog', key: 'nav.blog' },
  { to: '/privacy', key: 'nav.privacy' },
]

function closeMenu(){ open.value = false }
</script>

<template>
  <a class="skip" href="#main">{{ t('ui.skip') }}</a>

  <header class="nav">
    <div class="nav__inner container">
      <RouterLink class="brand" to="/" @click="closeMenu">
        <span class="brand__mark" aria-hidden="true">◆</span>
        <span class="brand__name">{{ t('appName') }}</span>
      </RouterLink>

      <nav class="nav__links" aria-label="Primary">
        <RouterLink
          v-for="l in links"
          :key="l.to"
          :to="l.to"
          class="nav__link"
          :class="{ 'is-active': route.path === l.to }"
        >
          {{ t(l.key) }}
        </RouterLink>
        <RouterLink to="/#contact" class="nav__link">{{ t('nav.contact') }}</RouterLink>
      </nav>

      <div class="nav__actions">
        <ThemeToggle />
        <LanguageToggle />
        <BaseButton class="nav__cta" variant="primary" size="sm" as="a" href="/#contact">
          {{ t('actions.getStarted') }}
        </BaseButton>

        <button class="burger" type="button" @click="open = !open" :aria-expanded="open">
          <span class="burger__line" />
          <span class="burger__line" />
          <span class="burger__line" />
        </button>
      </div>
    </div>

    <div v-if="open" class="drawer" @click.self="open=false">
      <div class="drawer__panel">
        <div class="drawer__top">
          <div class="drawer__title">{{ t('appName') }}</div>
          <BaseButton variant="ghost" size="sm" @click="open=false">×</BaseButton>
        </div>

        <div class="drawer__links">
          <RouterLink v-for="l in links" :key="l.to" :to="l.to" class="drawer__link" @click="closeMenu">
            {{ t(l.key) }}
          </RouterLink>
          <a class="drawer__link" href="/#contact" @click="closeMenu">{{ t('nav.contact') }}</a>
        </div>

        <div class="drawer__actions">
          <ThemeToggle />
          <LanguageToggle />
        </div>
      </div>
    </div>
  </header>
</template>

<style scoped>
.skip{
  position:absolute; inset-inline-start:1rem; inset-block-start:.5rem;
  padding:.5rem .75rem; border-radius:12px;
  background: var(--c-surface); border:1px solid var(--c-border);
  transform: translateY(-200%); transition: transform .2s ease;
  z-index: 80;
}
.skip:focus{ transform: translateY(0); outline:none; }

.nav{
  position: sticky; top: 0; z-index: 50;
  backdrop-filter: blur(12px);
  background: color-mix(in oklab, var(--c-bg) 72%, transparent);
  border-bottom: 1px solid color-mix(in oklab, var(--c-border) 70%, transparent);
}
.nav__inner{ display:flex; align-items:center; justify-content:space-between; padding:.85rem 0; gap:1rem; }
.brand{ display:flex; align-items:center; gap:.6rem; text-decoration:none; color: var(--c-text); font-weight:900; }
.brand__mark{ width:34px; height:34px; display:grid; place-items:center; border-radius:12px;
  background: color-mix(in oklab, var(--c-primary) 22%, var(--c-surface) 78%);
  border: 1px solid var(--c-border);
}
.brand__name{ letter-spacing:-.02em; }

.nav__links{ display:flex; align-items:center; gap:.75rem; }
.nav__link{ color: color-mix(in oklab, var(--c-text) 86%, var(--c-muted) 14%); text-decoration:none; font-weight:800; padding:.45rem .55rem; border-radius:12px; }
.nav__link:hover{ background: color-mix(in oklab, var(--c-surface) 85%, var(--c-primary) 15%); }
.nav__link.is-active{ color: var(--c-text); background: color-mix(in oklab, var(--c-surface) 82%, var(--c-primary) 18%); }

.nav__actions{ display:flex; align-items:center; gap:.5rem; }
.nav__cta{ display:none; }

.burger{ display:none; background: transparent; border:0; padding:.55rem; border-radius:14px; cursor:pointer; border:1px solid transparent; }
.burger:hover{ border-color: var(--c-border); background: var(--c-surface); }
.burger__line{ display:block; width:20px; height:2px; background: var(--c-text); opacity:.85; }
.burger__line + .burger__line{ margin-top:5px; }

.drawer{
  position: fixed; inset:0; background: color-mix(in oklab, black 35%, transparent);
  z-index: 70;
  display:grid; place-items: start end;
  padding: 1rem;
}
.drawer__panel{
  width: min(360px, 92vw);
  border-radius: 20px;
  background: var(--c-bg);
  border: 1px solid var(--c-border);
  box-shadow: var(--shadow-strong);
  padding: 1rem;
}
.drawer__top{ display:flex; align-items:center; justify-content:space-between; gap:1rem; margin-bottom:.75rem; }
.drawer__title{ font-weight:900; }
.drawer__links{ display:grid; gap:.25rem; margin: .75rem 0; }
.drawer__link{ padding:.75rem .8rem; border-radius:14px; text-decoration:none; color: var(--c-text); font-weight:800; }
.drawer__link:hover{ background: var(--c-surface); }
.drawer__actions{ display:flex; gap:.5rem; }

@media (max-width: 880px){
  .nav__links{ display:none; }
  .burger{ display:inline-grid; }
  .nav__cta{ display:inline-flex; }
}
</style>

<template>
  <section class="container">
    <div class="head">
      <h1>{{ t('account.title') }}</h1>
      <p class="muted">{{ isFa ? 'اطلاعات حساب شما (دمو)' : 'Your account (demo)' }}</p>
    </div>

    <div class="grid">
      <div class="panel">
        <h3>{{ isFa ? 'پروفایل' : 'Profile' }}</h3>
        <div class="two">
          <div>
            <p class="lbl">{{ isFa ? 'نام' : 'Name' }}</p>
            <input class="input" v-model="name" />
          </div>
          <div>
            <p class="lbl">{{ isFa ? 'ایمیل' : 'Email' }}</p>
            <input class="input" v-model="email" disabled />
          </div>
        </div>

        <div class="actions">
          <button class="btn primary" type="button" @click="save">{{ isFa ? 'ذخیره' : 'Save' }}</button>
          <button class="btn" type="button" @click="logout">{{ isFa ? 'خروج' : 'Logout' }}</button>
        </div>
      </div>

      <aside class="panel side">
        <h3>{{ isFa ? 'دسترسی سریع' : 'Quick actions' }}</h3>
        <RouterLink class="item" to="/orders">{{ t('nav.orders') }}</RouterLink>
        <RouterLink class="item" to="/wishlist">{{ t('nav.wishlist') }}</RouterLink>
        <RouterLink class="item" to="/shop">{{ t('nav.shop') }}</RouterLink>
      </aside>
    </div>
  </section>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/useAuthStore'
import { useToast } from '../composables/useToast'

const { t, locale } = useI18n()
const isFa = computed(() => locale.value === 'fa')
const toast = useToast()

const auth = useAuthStore()
const router = useRouter()

const name = ref(auth.user?.name || '')
const email = ref(auth.user?.email || '')

function save() {
  auth.updateProfile({ name: name.value.trim() })
  toast.success(isFa.value ? 'ذخیره شد.' : 'Saved.')
}

function logout() {
  auth.logout()
  toast.info(isFa.value ? 'خارج شدید.' : 'Signed out.')
  router.push('/')
}
</script>

<style scoped>
.head{ margin: 10px 0 14px; }
.grid{ display:grid; gap: 14px; grid-template-columns: 2fr 1fr; align-items:start; }
.panel{ border:1px solid var(--c-border); border-radius: 22px; background: color-mix(in srgb, var(--c-card) 92%, transparent); padding: 14px; }
.two{ display:grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.lbl{ margin: 0 0 6px; color: var(--c-muted); font-size: 13px; }
.input{ width:100%; padding: 12px 14px; border-radius: 16px; border:1px solid var(--c-border); background: color-mix(in srgb, var(--c-card) 86%, transparent); color: var(--c-text); }
.actions{ display:flex; gap:10px; margin-top: 12px; flex-wrap:wrap; }
.btn{ padding: 12px 14px; border-radius: 16px; border:1px solid var(--c-border); cursor:pointer; color: var(--c-text); background: color-mix(in srgb, var(--c-card) 85%, transparent); }
.primary{ background: radial-gradient(circle at 20% 20%, rgba(20,184,166,.9), rgba(59,130,246,.7)); border:1px solid rgba(255,255,255,.18); }
.side .item{ display:block; text-decoration:none; padding: 10px 12px; border-radius: 14px; border:1px solid var(--c-border); color: var(--c-text); margin-top: 8px; background: color-mix(in srgb, var(--c-card) 85%, transparent); }
@media (max-width: 980px){
  .grid{ grid-template-columns: 1fr; }
  .two{ grid-template-columns: 1fr; }
}
</style>

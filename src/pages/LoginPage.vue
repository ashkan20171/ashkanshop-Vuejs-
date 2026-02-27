<template>
  <section class="container">
    <div class="head">
      <h1>{{ t('auth.loginTitle') }}</h1>
      <p class="muted">{{ t('auth.loginHint') }}</p>
    </div>

    <div class="panel">
      <form class="form" @submit.prevent="submit">
        <label class="lbl">{{ isFa ? 'ایمیل' : 'Email' }}</label>
        <input class="input" v-model="email" type="email" autocomplete="email" required />

        <label class="lbl">{{ isFa ? 'رمز عبور' : 'Password' }}</label>
        <input class="input" v-model="password" type="password" autocomplete="current-password" required />

        <button class="btn primary" type="submit">{{ t('auth.login') }}</button>

        <div class="row">
          <span class="muted">{{ isFa ? 'حساب ندارید؟' : "Don't have an account?" }}</span>
          <RouterLink class="link" to="/auth/register">{{ t('auth.register') }}</RouterLink>
        </div>
      </form>
    </div>
  </section>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '../stores/useAuthStore'
import { useToast } from '../composables/useToast'

const { t, locale } = useI18n()
const isFa = computed(() => locale.value === 'fa')
const toast = useToast()

const auth = useAuthStore()
const router = useRouter()
const route = useRoute()

const email = ref('')
const password = ref('')

function submit() {
  try {
    auth.login({ email: email.value.trim(), password: password.value })
    toast.success(isFa.value ? 'با موفقیت وارد شدید.' : 'Signed in successfully.')
    const next = typeof route.query.next === 'string' ? route.query.next : '/account'
    router.push(next)
  } catch {
    toast.error(isFa.value ? 'ورود ناموفق بود.' : 'Login failed.')
  }
}
</script>

<style scoped>
.head{ margin: 10px 0 14px; }
.panel{ border:1px solid var(--c-border); border-radius: 22px; background: color-mix(in srgb, var(--c-card) 92%, transparent); padding: 14px; }
.form{ display:grid; gap:10px; max-width: 520px; }
.lbl{ font-size: 13px; color: var(--c-muted); }
.input{ padding: 12px 14px; border-radius: 16px; border:1px solid var(--c-border); background: color-mix(in srgb, var(--c-card) 86%, transparent); color: var(--c-text); }
.btn{ padding: 12px 14px; border-radius: 16px; border:1px solid rgba(255,255,255,.18); cursor:pointer; color: var(--c-text); background: color-mix(in srgb, var(--c-card) 85%, transparent); }
.primary{ background: radial-gradient(circle at 20% 20%, rgba(20,184,166,.9), rgba(59,130,246,.7)); }
.row{ display:flex; gap:10px; align-items:center; }
.link{ color: color-mix(in srgb, var(--c-accent2) 75%, white); text-decoration:none; font-weight:800; }
</style>

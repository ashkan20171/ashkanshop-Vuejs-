<template>
  <div v-if="open" class="wrap" role="region" aria-label="cookie banner">
    <div class="card">
      <p class="title">{{ isFa ? 'حریم خصوصی' : 'Privacy' }}</p>
      <p class="txt">
        {{ isFa
          ? 'این سایت برای ذخیره تنظیمات زبان، تم و سبد خرید از ذخیره‌ساز مرورگر استفاده می‌کند.'
          : 'This site uses browser storage to remember language, theme, and cart settings.' }}
      </p>
      <div class="actions">
        <button class="btn" type="button" @click="reject">{{ isFa ? 'فقط ضروری' : 'Essential only' }}</button>
        <button class="btn primary" type="button" @click="accept">{{ isFa ? 'قبول' : 'Accept' }}</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'

const KEY = 'ashkan_shop_cookie_v1'
const { locale } = useI18n()
const isFa = computed(() => locale.value === 'fa')

const open = ref(true)
try {
  const v = localStorage.getItem(KEY)
  open.value = !v
} catch {
  open.value = true
}

function accept() {
  try { localStorage.setItem(KEY, 'accepted') } catch {}
  open.value = false
}
function reject() {
  try { localStorage.setItem(KEY, 'essential') } catch {}
  open.value = false
}
</script>

<style scoped>
.wrap{
  position: fixed;
  inset-inline: 12px;
  inset-block-end: 12px;
  z-index: 50;
  display:flex;
  justify-content:center;
}
.card{
  width: min(980px, 100%);
  border: 1px solid var(--c-border);
  background: color-mix(in srgb, var(--c-card) 92%, transparent);
  border-radius: 18px;
  padding: 14px;
  box-shadow: 0 30px 70px rgba(0,0,0,.35);
  backdrop-filter: blur(10px);
}
.title{ margin:0 0 6px; font-weight:900; }
.txt{ margin:0 0 12px; color: var(--c-muted); }
.actions{ display:flex; gap:10px; justify-content:flex-end; flex-wrap:wrap; }
.btn{ border:1px solid var(--c-border); background: color-mix(in srgb, var(--c-card) 85%, transparent); color: var(--c-text); padding:10px 12px; border-radius: 14px; cursor:pointer; }
.primary{ background: radial-gradient(circle at 20% 20%, rgba(20,184,166,.9), rgba(59,130,246,.7)); border:1px solid rgba(255,255,255,.18); }
</style>

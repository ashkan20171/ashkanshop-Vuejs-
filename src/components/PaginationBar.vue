<template>
  <div class="bar" v-if="count > 1">
    <button class="btn" type="button" :disabled="page<=1" @click="set(page-1)">
      {{ isFa ? 'قبلی' : 'Prev' }}
    </button>

    <div class="pages" role="navigation" aria-label="pagination">
      <button
        v-for="p in pages"
        :key="p.key"
        class="p"
        :class="{ active: p.num === page, dots: p.dots }"
        type="button"
        :disabled="p.dots"
        @click="!p.dots && set(p.num)"
      >
        {{ p.dots ? '…' : p.num }}
      </button>
    </div>

    <button class="btn" type="button" :disabled="page>=count" @click="set(page+1)">
      {{ isFa ? 'بعدی' : 'Next' }}
    </button>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useProductsStore } from '../stores/useProductsStore'

const { locale } = useI18n()
const isFa = computed(() => locale.value === 'fa')
const ps = useProductsStore()

const page = computed(() => ps.page)
const count = computed(() => ps.pageCount)

const pages = computed(() => {
  const total = count.value
  const cur = page.value
  const out = []
  const push = (num) => out.push({ key: `p${num}`, num })
  const dots = (k) => out.push({ key: k, dots: true })

  if (total <= 7) {
    for (let i=1;i<=total;i++) push(i)
    return out
  }

  push(1)
  if (cur > 4) dots('d1')
  const start = Math.max(2, cur - 1)
  const end = Math.min(total - 1, cur + 1)
  for (let i=start;i<=end;i++) push(i)
  if (cur < total - 3) dots('d2')
  push(total)
  return out
})

function set(p) {
  ps.setPage(p)
  try { window.scrollTo({ top: 0, behavior: 'smooth' }) } catch {}
}
</script>

<style scoped>
.bar{ display:flex; align-items:center; justify-content:center; gap: 10px; margin: 16px 0 6px; }
.btn{ padding: 10px 12px; border-radius: 14px; border:1px solid var(--c-border); cursor:pointer; background: color-mix(in srgb, var(--c-card) 85%, transparent); color: var(--c-text); }
.btn:disabled{ opacity:.5; cursor:not-allowed; }
.pages{ display:flex; gap: 6px; flex-wrap:wrap; justify-content:center; }
.p{ min-width: 38px; padding: 9px 10px; border-radius: 14px; border:1px solid var(--c-border); cursor:pointer; background: color-mix(in srgb, var(--c-card) 85%, transparent); color: var(--c-text); }
.p.active{ background: radial-gradient(circle at 20% 20%, rgba(20,184,166,.9), rgba(59,130,246,.7)); border:1px solid rgba(255,255,255,.18); }
.p.dots{ cursor:default; opacity:.7; }
</style>

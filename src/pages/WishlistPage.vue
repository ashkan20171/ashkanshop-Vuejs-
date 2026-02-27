<template>
  <section class="container">
    <div class="head">
      <h1>{{ t('wishlist.title') }}</h1>
      <p class="muted">{{ isFa ? 'محصولاتی که پسندیدی' : 'Products you liked' }}</p>
    </div>

    <div v-if="!rows.length" class="empty">
      <p class="muted">{{ isFa ? 'لیست علاقه‌مندی‌ها خالی است.' : 'Wishlist is empty.' }}</p>
      <RouterLink class="btn primary" to="/shop">{{ t('nav.shop') }}</RouterLink>
    </div>

    <div v-else class="grid">
      <ProductCard v-for="p in rows" :key="p.id" :p="p" />
      <div class="actions">
        <button class="btn" type="button" @click="clear">{{ isFa ? 'پاک کردن' : 'Clear' }}</button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useProductsStore } from '../stores/useProductsStore'
import { useWishlistStore } from '../stores/useWishlistStore'
import ProductCard from '../components/ProductCard.vue'
import { useToast } from '../composables/useToast'

const { t, locale } = useI18n()
const isFa = computed(() => locale.value === 'fa')
const toast = useToast()

const ps = useProductsStore()
const wl = useWishlistStore()

const rows = computed(() => wl.ids.map(id => ps.byId(id)).filter(Boolean))

function clear() {
  wl.clear()
  toast.info(isFa.value ? 'پاک شد.' : 'Cleared.')
}
</script>

<style scoped>
.head{ margin: 10px 0 14px; }
.grid{ display:grid; grid-template-columns: repeat(12, 1fr); gap: 12px; }
.actions{ grid-column: 1 / -1; display:flex; justify-content:flex-end; }
.btn{ padding: 10px 12px; border-radius: 14px; border:1px solid var(--c-border); cursor:pointer; background: color-mix(in srgb, var(--c-card) 85%, transparent); color: var(--c-text); }
.empty{ margin-top: 18px; border:1px dashed var(--c-border); border-radius: 18px; padding: 14px; }
.primary{ display:inline-flex; margin-top: 10px; padding: 12px 14px; border-radius: 16px; border:1px solid rgba(255,255,255,.18); text-decoration:none; color: var(--c-text); background: radial-gradient(circle at 20% 20%, rgba(20,184,166,.9), rgba(59,130,246,.7)); }
</style>

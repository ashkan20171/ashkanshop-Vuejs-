<template>
  <div class="wrap" ref="root">
    <input
      v-model="q"
      class="in"
      type="search"
      :placeholder="t('nav.searchPh')"
      @focus="open=true"
      @keydown.down.prevent="move(1)"
      @keydown.up.prevent="move(-1)"
      @keydown.enter.prevent="goActive()"
      @keydown.esc.prevent="open=false"
    />

    <div v-if="open && q.trim()" class="dd" role="listbox">
      <button
        v-for="(p, idx) in items"
        :key="p.id"
        class="it"
        type="button"
        :data-on="idx===active"
        @mouseenter="active=idx"
        @click="go(p.id)"
      >
        <span class="t">{{ titleOf(p) }}</span>
        <span class="s muted">{{ subOf(p) }}</span>
      </button>

      <button v-if="items.length" class="all" type="button" @click="goSearch()">{{ t('nav.viewAll') }}</button>

      <div v-if="!items.length" class="none muted">{{ t('nav.noSearch') }}</div>
      <button v-else class="all" type="button" @click="goSearch()">{{ t('nav.viewAll') }}</button>
    </div>
  </div>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import { useProductsStore } from '../stores/useProductsStore'

const { t, locale } = useI18n()
const router = useRouter()
const ps = useProductsStore()

const q = ref('')
const open = ref(false)
const active = ref(0)
const root = ref(null)

const items = computed(() => {
  const s = q.value.trim().toLowerCase()
  if (!s) return []
  return ps.products
    .filter(p => ((p.title?.fa||'')+' '+(p.title?.en||'')+' '+(p.description?.fa||'')+' '+(p.description?.en||'')).toLowerCase().includes(s))
    .slice(0, 7)
})

function titleOf(p){ return locale.value === 'fa' ? p.title.fa : p.title.en }
function subOf(p){ return locale.value === 'fa' ? p.category : p.category }

function go(id){
  open.value = false
  q.value = ''
  router.push(`/product/${id}`)
}

function move(delta){
  const max = items.value.length - 1
  if (max < 0) return
  active.value = Math.min(max, Math.max(0, active.value + delta))
}
function goSearch(){
  const s = q.value.trim()
  if (!s) return
  open.value = false
  router.push({ path: '/search', query: { q: s } })
}

function goActive(){
  const p = items.value[active.value]
  if (p) go(p.id)
  else goSearch()
}

function onDoc(e){
  if (!root.value) return
  if (!root.value.contains(e.target)) open.value = false
}

onMounted(()=> document.addEventListener('click', onDoc))
onBeforeUnmount(()=> document.removeEventListener('click', onDoc))
</script>

<style scoped>
.wrap{ position:relative; }
.in{
  width: 260px; max-width: 42vw;
  border:1px solid var(--c-border); border-radius: 14px;
  padding: 9px 12px; background: transparent; color: var(--c-text);
}
.dd{
  position:absolute; top: calc(100% + 8px); inset-inline-start: 0;
  width: min(420px, 82vw);
  border:1px solid var(--c-border); border-radius: 16px;
  background: color-mix(in oklab, var(--c-surface) 90%, transparent);
  backdrop-filter: blur(14px);
  overflow:hidden;
  box-shadow: 0 18px 45px rgba(0,0,0,.12);
  z-index: 50;
}
.it{
  width:100%; text-align:start; padding: 10px 12px;
  background: transparent; border:0; cursor:pointer;
  display:flex; flex-direction:column; gap: 2px;
}
.it[data-on="true"], .it:hover{ background: color-mix(in oklab, var(--c-surface) 75%, var(--c-accent) 8%); }
.t{ font-weight: 700; }
.s{ font-size: 12px; }
.none{ padding: 10px 12px; }
</style>

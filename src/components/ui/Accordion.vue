<script setup>
import { ref } from 'vue'
const props = defineProps({ items: { type: Array, default: () => [] } })
const openIndex = ref(0)
function toggle(i){ openIndex.value = openIndex.value === i ? -1 : i }
</script>

<template>
  <div class="acc">
    <div v-for="(it,i) in props.items" :key="i" class="acc__item">
      <button class="acc__btn" type="button" @click="toggle(i)" :aria-expanded="openIndex===i">
        <span>{{ it.title }}</span>
        <span class="acc__icon" aria-hidden="true">{{ openIndex===i ? '−' : '+' }}</span>
      </button>
      <div v-show="openIndex===i" class="acc__panel" role="region">
        <div class="acc__content" v-html="it.content" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.acc{ display:grid; gap:.7rem; }
.acc__item{ border:1px solid var(--c-border); border-radius:16px; overflow:hidden; background: var(--c-surface); }
.acc__btn{
  width:100%; display:flex; justify-content:space-between; align-items:center; gap:1rem;
  padding: .9rem 1rem; background: transparent; border:0; cursor:pointer;
  color: var(--c-text); font-weight:800;
}
.acc__panel{ border-top:1px solid var(--c-border); }
.acc__content{ padding: .9rem 1rem; color: color-mix(in oklab, var(--c-text) 85%, var(--c-muted) 15%); }
.acc__icon{ opacity:.8; font-size:1.2rem; }
</style>

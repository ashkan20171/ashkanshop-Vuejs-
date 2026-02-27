<template>
  <div v-if="count" class="bar" role="region" :aria-label="t('compare.title')">
    <div class="inner">
      <div class="left">
        <span class="badge">{{ count }}</span>
        <span class="txt">{{ t('compare.itemsSelected') }}</span>
      </div>

      <div class="right">
        <RouterLink class="btn" to="/compare">{{ t('compare.go') }}</RouterLink>
        <button class="btn ghost" type="button" @click="cmp.clear()">{{ t('actions.clear') }}</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useCompareStore } from '../stores/useCompareStore'
const { t } = useI18n()
const cmp = useCompareStore()
const count = computed(()=> cmp.count)
</script>

<style scoped>
.bar{ position: sticky; bottom: 10px; z-index: 40; margin: 0 auto; width: min(980px, calc(100% - 24px)); }
.inner{
  display:flex; align-items:center; justify-content:space-between; gap: 10px;
  padding: 12px 12px; border-radius: 18px; border:1px solid var(--c-border);
  background: color-mix(in oklab, var(--c-surface) 88%, transparent);
  backdrop-filter: blur(14px);
  box-shadow: 0 20px 45px rgba(0,0,0,.10);
}
.left{ display:flex; align-items:center; gap: 10px; }
.badge{ width: 30px; height: 30px; border-radius: 999px; display:grid; place-items:center; background: var(--c-accent); color:#fff; font-weight: 700; }
.txt{ color: var(--c-text); font-weight: 600; }
.right{ display:flex; gap: 8px; }
.btn{ border:1px solid var(--c-border); padding: 9px 12px; border-radius: 14px; background: var(--c-surface); text-decoration:none; color: var(--c-text); cursor:pointer; }
.btn.ghost{ background: transparent; }
.btn:hover{ border-color: color-mix(in oklab, var(--c-border) 40%, var(--c-accent)); }
</style>

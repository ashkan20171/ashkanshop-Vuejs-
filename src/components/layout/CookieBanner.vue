<script setup>
import { ref } from 'vue'
import BaseButton from '../ui/BaseButton.vue'
import BaseCard from '../ui/BaseCard.vue'
import { useI18n } from 'vue-i18n'

const STORAGE_KEY = 'ashkan.cookiesAccepted'
const { locale } = useI18n()
const isFa = () => locale.value === 'fa'

const open = ref(localStorage.getItem(STORAGE_KEY) !== '1')

function accept(){
  localStorage.setItem(STORAGE_KEY, '1')
  open.value = false
}
</script>

<template>
  <div v-if="open" class="banner" role="dialog" aria-live="polite">
    <BaseCard class="card">
      <div class="txt">
        <div class="title">{{ isFa() ? 'کوکی و تنظیمات' : 'Cookies & preferences' }}</div>
        <div class="desc">
          {{ isFa() ? 'برای ذخیره زبان و تم از localStorage استفاده می‌شود.' : 'We use localStorage to persist language and theme.' }}
        </div>
      </div>
      <div class="actions">
        <BaseButton variant="primary" size="sm" @click="accept">
          {{ isFa() ? 'قبول' : 'Accept' }}
        </BaseButton>
      </div>
    </BaseCard>
  </div>
</template>

<style scoped>
.banner{ position: fixed; inset-inline: 1rem; inset-block-end: 1rem; z-index: 55; display:flex; justify-content:center; }
.card{ width:min(860px, 100%); padding: 1rem; display:flex; align-items:center; justify-content:space-between; gap: 1rem; }
.title{ font-weight:1000; }
.desc{ opacity:.82; font-weight:750; margin-top:.2rem; }
@media (max-width: 720px){
  .card{ flex-direction:column; align-items:flex-start; }
}
</style>

<template>
  <div class="wrap">
    <div class="head">
      <div>
        <h2 class="h">{{ t('reviews.title') }}</h2>
        <p class="muted">{{ t('reviews.subtitle') }}</p>
      </div>

      <div class="sum">
        <div class="avg">{{ avgText }}</div>
        <RatingStars :value="avgValue" :count="count" />
      </div>
    </div>

    <div class="grid">
      <form class="card form" @submit.prevent="submit">
        <div class="row">
          <label class="lab">{{ t('reviews.name') }}</label>
          <input v-model="name" class="in" type="text" maxlength="40" :placeholder="t('reviews.namePh')" />
        </div>

        <div class="row">
          <label class="lab">{{ t('reviews.rating') }}</label>
          <select v-model.number="rating" class="in">
            <option :value="5">5</option>
            <option :value="4">4</option>
            <option :value="3">3</option>
            <option :value="2">2</option>
            <option :value="1">1</option>
          </select>
        </div>

        <div class="row">
          <label class="lab">{{ t('reviews.text') }}</label>
          <textarea v-model="text" class="in ta" rows="4" maxlength="600" :placeholder="t('reviews.textPh')"></textarea>
        </div>

        <button class="btn primary" type="submit">{{ t('reviews.submit') }}</button>
        <p class="tiny muted">{{ t('reviews.notice') }}</p>
      </form>

      <div class="card list">
        <div v-if="!list.length" class="empty">
          <p class="muted">{{ t('reviews.empty') }}</p>
        </div>

        <div v-else class="items">
          <article v-for="r in list" :key="r.id" class="it">
            <div class="top">
              <div class="who">
                <span class="nm">{{ r.name }}</span>
                <span class="dt">{{ formatDate(r.createdAt) }}</span>
              </div>
              <RatingStars :value="r.rating" :count="0" />
            </div>
            <p class="tx">{{ r.text }}</p>
            <button v-if="canDelete" class="del" type="button" @click="remove(r.id)">{{ t('actions.delete') }}</button>
          </article>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import RatingStars from './RatingStars.vue'
import { useReviewsStore } from '../stores/useReviewsStore'
import { useAuthStore } from '../stores/useAuthStore'

const props = defineProps({ productId: { type: String, required: true } })

const { t, locale } = useI18n()
const rs = useReviewsStore()
const auth = useAuthStore()

const list = computed(()=> rs.list(props.productId))
const count = computed(()=> rs.count(props.productId))
const avgValue = computed(()=> rs.avg(props.productId))
const avgText = computed(()=> avgValue.value ? avgValue.value.toFixed(1) : '—')
const canDelete = computed(()=> auth.isAuthed) // demo: allow delete when logged in

const name = ref('')
const rating = ref(5)
const text = ref('')

function submit(){
  if (!text.value.trim()) return
  rs.add(props.productId, { name: name.value, rating: rating.value, text: text.value })
  text.value = ''
}
function remove(id){
  rs.remove(props.productId, id)
}
function formatDate(ts){
  try{
    const d = new Date(ts)
    return d.toLocaleDateString(locale.value === 'fa' ? 'fa-IR' : 'en-US', { year:'numeric', month:'short', day:'2-digit' })
  } catch { return '' }
}
</script>

<style scoped>
.wrap{ margin-top: 18px; }
.head{ display:flex; align-items:flex-end; justify-content:space-between; gap: 10px; margin-bottom: 12px; }
.h{ margin:0; }
.sum{ text-align:end; }
.avg{ font-weight: 800; font-size: 22px; }

.grid{ display:grid; grid-template-columns: 1fr 1.2fr; gap: 12px; }
.card{ border:1px solid var(--c-border); border-radius: 22px; background: var(--c-surface); padding: 12px; }
.form{ display:grid; gap: 10px; }
.row{ display:grid; gap: 6px; }
.lab{ font-size: 12px; color: var(--c-muted); }
.in{ border:1px solid var(--c-border); background: transparent; border-radius: 14px; padding: 10px 12px; color: var(--c-text); }
.ta{ resize: vertical; min-height: 110px; }
.btn{ border:1px solid var(--c-border); border-radius: 14px; padding: 10px 12px; cursor:pointer; background: transparent; color: var(--c-text); }
.btn.primary{ background: var(--c-accent); color:#fff; border-color: color-mix(in oklab, var(--c-accent), #000 10%); }
.btn:hover{ filter: brightness(1.02); }
.tiny{ font-size: 12px; margin:0; }

.items{ display:grid; gap: 10px; }
.it{ border:1px solid var(--c-border); border-radius: 18px; padding: 10px; }
.top{ display:flex; justify-content:space-between; gap: 10px; align-items:flex-start; }
.who{ display:flex; flex-direction:column; gap: 2px; }
.nm{ font-weight: 700; }
.dt{ font-size: 12px; color: var(--c-muted); }
.tx{ margin: 8px 0 0; white-space: pre-wrap; }
.del{ margin-top: 8px; background: transparent; border:0; color: var(--c-muted); cursor:pointer; text-decoration: underline; }

.empty{ display:grid; place-items:center; padding: 24px 12px; }
@media (max-width: 900px){
  .grid{ grid-template-columns: 1fr; }
  .sum{ text-align:start; }
}
</style>

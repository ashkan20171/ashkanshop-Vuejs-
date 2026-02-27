<script setup>
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import BaseCard from './ui/BaseCard.vue'
import BaseButton from './ui/BaseButton.vue'
import BaseInput from './ui/BaseInput.vue'
import { useToast } from '../plugins/toast'

const { t, locale } = useI18n()
const isFa = computed(() => locale.value === 'fa')
const toast = useToast()

const name = ref('')
const email = ref('')
const message = ref('')
const touched = ref(false)
const sending = ref(false)

const emailOk = computed(() => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()))
const nameErr = computed(() => (touched.value && !name.value.trim() ? t('errors.required') : ''))
const emailErr = computed(() => (touched.value && !email.value.trim() ? t('errors.required') : (touched.value && !emailOk.value ? t('errors.email') : '')))
const msgErr = computed(() => (touched.value && !message.value.trim() ? t('errors.required') : ''))

const valid = computed(() => !!name.value.trim() && emailOk.value && !!message.value.trim())

async function submit() {
  touched.value = true
  if (!valid.value) {
    toast.push({ message: t('contact.form.error'), type: 'danger' })
    return
  }
  sending.value = true
  // demo delay
  await new Promise((r) => setTimeout(r, 600))
  sending.value = false
  toast.push({ message: t('contact.form.success'), type: 'success' })

  name.value = ''
  email.value = ''
  message.value = ''
  touched.value = false
}
</script>

<template>
  <section id="contact" class="section">
    <div class="container">
      <div class="head">
        <h2 class="title">{{ t('contact.title') }}</h2>
        <p class="sub">{{ t('contact.subtitle') }}</p>
      </div>

      <div class="grid">
        <BaseCard class="formCard">
          <form class="form" @submit.prevent="submit">
            <BaseInput v-model="name" :label="t('contact.form.name')" name="name" autocomplete="name" :error="nameErr" />
            <BaseInput v-model="email" :label="t('contact.form.email')" name="email" autocomplete="email" type="email" :error="emailErr" />
            <label class="field">
              <span class="field__label">{{ t('contact.form.message') }}</span>
              <textarea
                class="field__control"
                :class="{ 'field__control--error': !!msgErr }"
                rows="5"
                v-model="message"
                name="message"
              />
              <span v-if="msgErr" class="field__error">{{ msgErr }}</span>
            </label>

            <div class="actions">
              <BaseButton variant="primary" size="lg" :disabled="sending">
                {{ sending ? (isFa ? 'در حال ارسال…' : 'Sending…') : t('actions.send') }}
              </BaseButton>
            </div>
          </form>
        </BaseCard>

        <BaseCard class="info">
          <div class="info__title">{{ isFa ? 'اطلاعات' : 'Info' }}</div>
          <ul class="info__list">
            <li><span class="k">{{ isFa ? 'ایمیل' : 'Email' }}:</span> demo@ashkan.studio</li>
            <li><span class="k">{{ isFa ? 'زمان پاسخ' : 'Response' }}:</span> 24–48h</li>
            <li><span class="k">{{ isFa ? 'محل' : 'Location' }}:</span> Europe / Remote</li>
          </ul>

          <div class="info__note">
            {{ isFa ? 'این فرم دمو است (بک‌اند ندارد). در مرحله بعد می‌توانیم API و ارسال ایمیل واقعی اضافه کنیم.' : 'This form is a demo (no backend). Next step: API + real email sending.' }}
          </div>
        </BaseCard>
      </div>
    </div>
  </section>
</template>

<style scoped>
.section{ padding: 2.8rem 0 3.2rem; }
.head{ display:grid; gap:.55rem; margin-bottom: 1.1rem; }
.title{ font-size:1.9rem; letter-spacing:-.03em; }
.sub{ opacity:.85; max-width: 70ch; }

.grid{ display:grid; grid-template-columns: 1.05fr .95fr; gap: 1rem; align-items:start; }
.formCard{ padding: 1.2rem; }
.form{ display:grid; gap: .9rem; }

.field{ display:grid; gap:.4rem; }
.field__label{ font-weight:700; opacity:.9; }
.field__control{
  width:100%;
  background: color-mix(in oklab, var(--c-surface) 92%, var(--c-bg) 8%);
  border: 1px solid var(--c-border);
  border-radius: 14px;
  padding: .75rem .9rem;
  color: var(--c-text);
  outline:none;
  transition: border-color .2s ease, box-shadow .2s ease;
  resize: vertical;
}
.field__control:focus{
  border-color: color-mix(in oklab, var(--c-primary) 70%, var(--c-border) 30%);
  box-shadow: 0 0 0 4px color-mix(in oklab, var(--c-primary) 18%, transparent);
}
.field__control--error{ border-color: color-mix(in oklab, var(--c-danger) 70%, var(--c-border) 30%); }
.field__error{ color: var(--c-danger); font-size:.9rem; }

.actions{ margin-top:.3rem; display:flex; justify-content:flex-start; }

.info{ padding: 1.2rem; }
.info__title{ font-weight:1000; font-size: 1.1rem; }
.info__list{ margin:.8rem 0 0; padding:0 1rem; display:grid; gap:.45rem; opacity:.9; }
.k{ font-weight:900; }
.info__note{ margin-top: 1rem; opacity:.8; font-weight:700; line-height:1.7; }

@media (max-width: 900px){ .grid{ grid-template-columns:1fr; } }
</style>

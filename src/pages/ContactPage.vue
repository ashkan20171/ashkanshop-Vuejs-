<template>
  <section class="container">
    <div class="card hero">
      <div class="heroText">
        <h1>{{ isFa ? 'تماس با ما' : 'Contact Us' }}</h1>
        <p class="muted">
          {{
            isFa
              ? 'هر سوالی درباره محصولات، سفارش‌ها یا همکاری دارید، همینجا با ما در ارتباط باشید.'
              : 'Questions about products, orders, or partnerships? Reach out right here.'
          }}
        </p>

        <div class="quick">
          <div class="qItem">
            <div class="qLabel">{{ isFa ? 'ایمیل' : 'Email' }}</div>
            <a class="qValue" href="mailto:support@Ashkan.example">support@Ashkan.example</a>
          </div>
          <div class="qItem">
            <div class="qLabel">{{ isFa ? 'تلفن' : 'Phone' }}</div>
            <a class="qValue" href="tel:+49000000000">+49 000 000 000</a>
          </div>
          <div class="qItem">
            <div class="qLabel">{{ isFa ? 'ساعت پاسخگویی' : 'Support hours' }}</div>
            <div class="qValue">{{ isFa ? '۹ تا ۱۸ (روزهای کاری)' : '9–18 (business days)' }}</div>
          </div>
        </div>
      </div>

      <div class="heroArt" aria-hidden="true">
        <div class="orb a"></div>
        <div class="orb b"></div>
        <div class="grid"></div>
      </div>
    </div>

    <div class="grid2">
      <div class="card">
        <h2>{{ isFa ? 'فرم پیام' : 'Message form' }}</h2>
        <p class="muted">
          {{ isFa ? 'پیام شما مستقیم برای تیم پشتیبانی ثبت می‌شود (دمو).' : 'Your message is logged for support (demo).' }}
        </p>

        <form class="form" @submit.prevent="submit">
          <label class="field">
            <span class="label">{{ isFa ? 'نام' : 'Name' }}</span>
            <input v-model="name" class="input" :placeholder="isFa ? 'نام و نام خانوادگی' : 'Full name'" />
          </label>

          <label class="field">
            <span class="label">{{ isFa ? 'ایمیل' : 'Email' }}</span>
            <input v-model="email" class="input" type="email" placeholder="name@example.com" />
          </label>

          <label class="field">
            <span class="label">{{ isFa ? 'موضوع' : 'Subject' }}</span>
            <input v-model="subject" class="input" :placeholder="isFa ? 'مثلاً پیگیری سفارش' : 'e.g. Order status'" />
          </label>

          <label class="field">
            <span class="label">{{ isFa ? 'پیام' : 'Message' }}</span>
            <textarea v-model="message" class="input area" rows="5" :placeholder="isFa ? 'پیام خود را بنویسید…' : 'Write your message…'"></textarea>
          </label>

          <div class="actions">
            <button class="btn primary" type="submit">{{ isFa ? 'ارسال پیام' : 'Send message' }}</button>
            <button class="btn" type="button" @click="openChat">
              {{ isFa ? 'چت‌بات' : 'Chat bot' }}
            </button>
          </div>

          <p class="note muted">
            {{
              isFa
                ? 'نکته: این فرم فعلاً دمو است. در مرحله بک‌اند، به API متصل می‌شود.'
                : 'Note: this form is demo for now. We will connect it to an API in backend phase.'
            }}
          </p>
        </form>
      </div>

      <div class="card">
        <h2>{{ isFa ? 'آدرس و نقشه' : 'Address & map' }}</h2>
        <p class="muted">
          {{ isFa ? 'برای نسخه نهایی، نقشه واقعی (Google/OSM) اضافه می‌کنیم.' : 'In the final version we can embed a real map (Google/OSM).' }}
        </p>

        <div class="map" role="img" :aria-label="isFa ? 'نقشه' : 'Map'">
          <div class="pin">📍</div>
          <div class="mapText">
            <div class="strong">{{ isFa ? 'Berlin (Demo)' : 'Berlin (Demo)' }}</div>
            <div class="muted">{{ isFa ? 'خیابان نمونه، پلاک ۱۲' : 'Sample street, No. 12' }}</div>
          </div>
        </div>

        <div class="mini">
          <div class="miniTitle">{{ isFa ? 'سوالات پرتکرار' : 'Quick FAQ' }}</div>
          <div class="faq">
            <details>
              <summary>{{ isFa ? 'ارسال چقدر طول می‌کشد؟' : 'How long is delivery?' }}</summary>
              <p class="muted">{{ isFa ? 'معمولاً ۲ تا ۴ روز کاری (دمو).' : 'Usually 2–4 business days (demo).' }}</p>
            </details>
            <details>
              <summary>{{ isFa ? 'شرایط مرجوعی چیست؟' : 'What is the return policy?' }}</summary>
              <p class="muted">{{ isFa ? 'تا ۷ روز با حفظ شرایط کالا (دمو).' : 'Up to 7 days, item unused (demo).' }}</p>
            </details>
            <details>
              <summary>{{ isFa ? 'پرداخت آنلاین دارید؟' : 'Do you support online payment?' }}</summary>
              <p class="muted">{{ isFa ? 'فعلاً دمو؛ در بک‌اند اضافه می‌شود.' : 'Demo for now; will be added in backend.' }}</p>
            </details>
          </div>

          <router-link class="link" to="/faq">{{ isFa ? 'مشاهده صفحه FAQ →' : 'View full FAQ →' }}</router-link>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useToast } from '../composables/useToast'
import { useChatBotStore } from '../stores/useChatBotStore'

const { locale } = useI18n()
const isFa = computed(() => locale.value === 'fa')
const { pushToast } = useToast()
const chat = useChatBotStore()

const name = ref('')
const email = ref('')
const subject = ref('')
const message = ref('')

function submit() {
  if (!name.value.trim() || !email.value.trim() || !message.value.trim()) {
    pushToast(isFa.value ? 'لطفاً نام، ایمیل و پیام را کامل کنید.' : 'Please fill name, email and message.', 'warning')
    return
  }
  pushToast(isFa.value ? 'پیام شما ثبت شد ✅ (دمو)' : 'Message submitted ✅ (demo)', 'success')
  name.value = ''
  email.value = ''
  subject.value = ''
  message.value = ''
}

function openChat() {
  chat.openChat()
}
</script>

<style scoped>
.container { padding: 22px 16px; }
.card {
  border: 1px solid var(--c-border);
  border-radius: 22px;
  background: color-mix(in oklab, var(--c-surface) 92%, transparent);
  box-shadow: 0 14px 40px rgba(0,0,0,.12);
  padding: 18px;
}

.hero {
  position: relative;
  overflow: hidden;
  display: grid;
  grid-template-columns: 1.2fr .8fr;
  gap: 14px;
  align-items: center;
}

.heroText h1 { margin: 0 0 8px; font-size: clamp(26px, 4vw, 40px); }
.muted { color: var(--c-muted); }

.quick {
  margin-top: 14px;
  display: grid;
  gap: 10px;
}
.qItem {
  display: flex;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 12px;
  border-radius: 16px;
  border: 1px solid var(--c-border);
  background: color-mix(in oklab, var(--c-surface) 88%, transparent);
}
.qLabel { color: var(--c-muted); font-size: 13px; }
.qValue { font-weight: 700; }

.heroArt { position: relative; min-height: 180px; }
.orb { position: absolute; filter: blur(18px); opacity: .65; border-radius: 999px; }
.orb.a { width: 240px; height: 240px; inset-inline-end: -60px; inset-block-start: -70px;
  background: radial-gradient(circle at 30% 30%, color-mix(in oklab, var(--c-accent) 70%, transparent), transparent 60%);
}
.orb.b { width: 260px; height: 260px; inset-inline-start: -80px; inset-block-end: -90px;
  background: radial-gradient(circle at 30% 30%, color-mix(in oklab, var(--c-cta) 70%, transparent), transparent 60%);
}
.grid {
  position: absolute; inset: 0;
  background-image: linear-gradient(color-mix(in oklab, var(--c-border) 60%, transparent) 1px, transparent 1px),
    linear-gradient(90deg, color-mix(in oklab, var(--c-border) 60%, transparent) 1px, transparent 1px);
  background-size: 28px 28px;
  mask-image: radial-gradient(circle at 60% 40%, #000 0%, transparent 65%);
  opacity: .5;
}

.grid2 { margin-top: 16px; display: grid; gap: 14px; grid-template-columns: 1fr 1fr; }

.form { margin-top: 10px; display: grid; gap: 10px; }
.field { display: grid; gap: 6px; }
.label { font-size: 13px; color: var(--c-muted); }
.input {
  border: 1px solid var(--c-border);
  background: transparent;
  border-radius: 14px;
  padding: 10px 12px;
  outline: none;
}
.area { resize: vertical; min-height: 120px; }

.actions { display: flex; gap: 10px; flex-wrap: wrap; margin-top: 8px; }
.btn {
  border: 1px solid var(--c-border);
  background: transparent;
  border-radius: 14px;
  padding: 10px 12px;
  cursor: pointer;
  font-weight: 700;
}
.primary {
  border-color: color-mix(in oklab, var(--c-cta) 70%, var(--c-border));
  background: linear-gradient(180deg, color-mix(in oklab, var(--c-cta) 85%, transparent), color-mix(in oklab, var(--c-cta) 70%, transparent));
  color: #fff;
}
.note { margin-top: 10px; font-size: 13px; }

.map {
  margin-top: 12px;
  border: 1px dashed color-mix(in oklab, var(--c-border) 90%, transparent);
  border-radius: 18px;
  min-height: 210px;
  display: grid;
  place-items: center;
  position: relative;
  overflow: hidden;
  background: radial-gradient(120% 120% at 10% 20%, color-mix(in oklab, var(--c-accent) 14%, transparent), transparent),
    radial-gradient(120% 120% at 80% 70%, color-mix(in oklab, var(--c-cta) 12%, transparent), transparent);
}
.pin { font-size: 26px; position: absolute; inset-block-start: 16px; inset-inline-start: 16px; opacity: .9; }
.mapText { text-align: center; }
.strong { font-weight: 800; }

.mini { margin-top: 14px; }
.miniTitle { font-weight: 800; margin-bottom: 8px; }
.faq details { border: 1px solid var(--c-border); border-radius: 14px; padding: 10px 12px; background: transparent; margin-bottom: 8px; }
.faq summary { cursor: pointer; font-weight: 700; }
.link { display: inline-block; margin-top: 6px; font-weight: 800; color: var(--c-accent); }

@media (max-width: 920px) {
  .hero { grid-template-columns: 1fr; }
  .grid2 { grid-template-columns: 1fr; }
}
</style>

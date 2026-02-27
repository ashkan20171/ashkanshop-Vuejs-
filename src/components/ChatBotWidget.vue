<template>
  <div class="chatbot" :class="{ open: chat.open }" aria-live="polite">
    <button class="fab" type="button" @click="toggle" :aria-label="labelToggle">
      <span class="dot" aria-hidden="true"></span>
      <span class="fabIcon" aria-hidden="true">💬</span>
    </button>

    <div v-if="chat.open" class="panel" role="dialog" aria-modal="false" :aria-label="title">
      <header class="head">
        <div class="titleWrap">
          <div class="avatar" aria-hidden="true">A</div>
          <div>
            <div class="title">{{ title }}</div>
            <div class="sub">{{ subtitle }}</div>
          </div>
        </div>

        <div class="headActions">
          <button class="iconBtn" type="button" @click="clear" :title="tClear">🧹</button>
          <button class="iconBtn" type="button" @click="toggle" :title="tClose">✕</button>
        </div>
      </header>

      <div ref="listEl" class="msgs">
        <div v-if="!chat.hasMessages" class="empty">
          <p class="muted">{{ emptyText }}</p>
          <div class="chips">
            <button class="chip" @click="quick('shipping')">{{ chipShipping }}</button>
            <button class="chip" @click="quick('returns')">{{ chipReturns }}</button>
            <button class="chip" @click="quick('product')">{{ chipProduct }}</button>
            <button class="chip" @click="quick('order')">{{ chipOrder }}</button>
          </div>
        </div>

        <div v-for="(m, i) in chat.messages" :key="i" class="msg" :class="m.role">
          <div class="bubble">
            <div class="text" v-text="m.text"></div>
            <div class="meta">{{ fmtTime(m.at) }}</div>
          </div>
        </div>
      </div>

      <form class="composer" @submit.prevent="send">
        <input
          v-model="input"
          class="input"
          :placeholder="placeholder"
          autocomplete="off"
          inputmode="text"
        />
        <button class="send" type="submit">{{ tSend }}</button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch, nextTick } from 'vue'
import { useI18n } from 'vue-i18n'
import { useChatBotStore } from '../stores/useChatBotStore'
import { useToast } from '../composables/useToast'

const { locale } = useI18n()
const isFa = computed(() => locale.value === 'fa')

const chat = useChatBotStore()
const { pushToast } = useToast()

const input = ref('')
const listEl = ref(null)

const title = computed(() => (isFa.value ? 'چت‌بات اشکان' : 'Ashkan Chat'))
const subtitle = computed(() => (isFa.value ? 'پاسخ‌گو (آفلاین/دمو)' : 'Helper (offline/demo)'))
const placeholder = computed(() => (isFa.value ? 'پیام شما…' : 'Type a message…'))

const tSend = computed(() => (isFa.value ? 'ارسال' : 'Send'))
const tClose = computed(() => (isFa.value ? 'بستن' : 'Close'))
const tClear = computed(() => (isFa.value ? 'پاک کردن گفتگو' : 'Clear chat'))

const emptyText = computed(() =>
  isFa.value
    ? 'سلام! من می‌تونم درباره ارسال، مرجوعی، محصولات و پیگیری سفارش راهنمایی‌ات کنم.'
    : 'Hi! I can help with shipping, returns, products, and order tracking.'
)

const chipShipping = computed(() => (isFa.value ? 'ارسال' : 'Shipping'))
const chipReturns = computed(() => (isFa.value ? 'مرجوعی' : 'Returns'))
const chipProduct = computed(() => (isFa.value ? 'پیشنهاد محصول' : 'Product help'))
const chipOrder = computed(() => (isFa.value ? 'پیگیری سفارش' : 'Track order'))

const labelToggle = computed(() => (chat.open ? (isFa.value ? 'بستن چت' : 'Close chat') : (isFa.value ? 'باز کردن چت' : 'Open chat')))

function toggle() {
  chat.toggle()
  if (chat.open) {
    nextTick(() => scrollToBottom())
    if (!chat.hasMessages) {
      // Seed a friendly greeting
      chat.send(isFa.value ? 'سلام' : 'hello', locale.value)
    }
  }
}

function clear() {
  chat.clear()
  pushToast(isFa.value ? 'گفتگو پاک شد.' : 'Chat cleared.', 'info')
}

function quick(kind) {
  const map = {
    shipping: isFa.value ? 'ارسال چطوریه؟' : 'How does shipping work?',
    returns: isFa.value ? 'شرایط مرجوعی چیه؟' : 'What is your return policy?',
    product: isFa.value ? 'یه محصول خوب پیشنهاد بده' : 'Recommend a product',
    order: isFa.value ? 'پیگیری سفارش' : 'Track my order'
  }
  input.value = map[kind] || ''
  send()
}

function send() {
  const text = input.value.trim()
  if (!text) return
  chat.send(text, locale.value)
  input.value = ''
  nextTick(() => scrollToBottom())
}

function scrollToBottom() {
  const el = listEl.value
  if (!el) return
  el.scrollTop = el.scrollHeight
}

function fmtTime(iso) {
  if (!iso) return ''
  try {
    const d = new Date(iso)
    return d.toLocaleTimeString(isFa.value ? 'fa-IR' : 'en-US', { hour: '2-digit', minute: '2-digit' })
  } catch {
    return ''
  }
}

onMounted(() => {
  chat.hydrate()
})

watch(() => chat.open, (v) => {
  if (v) nextTick(() => scrollToBottom())
})
</script>

<style scoped>
.chatbot {
  position: fixed;
  inset-inline-end: 18px;
  inset-block-end: 18px;
  z-index: 60;
}

.fab {
  width: 54px;
  height: 54px;
  border-radius: 999px;
  border: 1px solid color-mix(in oklab, var(--c-border) 70%, transparent);
  background: radial-gradient(120% 120% at 20% 10%, color-mix(in oklab, var(--c-accent) 35%, transparent), transparent),
    linear-gradient(180deg, color-mix(in oklab, var(--c-surface) 85%, transparent), var(--c-surface));
  box-shadow: 0 14px 40px rgba(0,0,0,.18);
  display: grid;
  place-items: center;
  cursor: pointer;
  position: relative;
}

.fabIcon { font-size: 20px; transform: translateY(-1px); }
.dot {
  position: absolute;
  inset-inline-end: 12px;
  inset-block-start: 12px;
  width: 9px;
  height: 9px;
  border-radius: 999px;
  background: var(--c-cta);
  box-shadow: 0 0 0 3px color-mix(in oklab, var(--c-cta) 20%, transparent);
}

.panel {
  position: absolute;
  inset-inline-end: 0;
  inset-block-end: 70px;
  width: min(360px, calc(100vw - 32px));
  height: 520px;
  border-radius: 18px;
  border: 1px solid var(--c-border);
  background: color-mix(in oklab, var(--c-surface) 92%, transparent);
  backdrop-filter: blur(10px);
  box-shadow: 0 18px 60px rgba(0,0,0,.22);
  overflow: hidden;
  display: grid;
  grid-template-rows: auto 1fr auto;
}

.head {
  padding: 12px 12px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  border-bottom: 1px solid var(--c-border);
}

.titleWrap { display: flex; align-items: center; gap: 10px; }
.avatar {
  width: 34px; height: 34px; border-radius: 12px;
  display: grid; place-items: center;
  background: linear-gradient(135deg, color-mix(in oklab, var(--c-accent) 70%, transparent), color-mix(in oklab, var(--c-cta) 70%, transparent));
  color: #fff;
  font-weight: 800;
}

.title { font-weight: 800; }
.sub { font-size: 12px; color: var(--c-muted); }

.headActions { display: flex; gap: 8px; }
.iconBtn {
  width: 34px; height: 34px;
  border-radius: 12px;
  border: 1px solid var(--c-border);
  background: transparent;
  cursor: pointer;
}

.msgs {
  padding: 12px;
  overflow: auto;
}

.empty { padding: 10px; }
.chips { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px; }
.chip {
  border: 1px solid var(--c-border);
  background: color-mix(in oklab, var(--c-surface) 86%, transparent);
  padding: 8px 10px;
  border-radius: 999px;
  cursor: pointer;
  font-size: 13px;
}

.msg { display: flex; margin: 8px 0; }
.msg.user { justify-content: flex-end; }
.msg.bot { justify-content: flex-start; }

.bubble {
  max-width: 82%;
  padding: 10px 10px;
  border-radius: 16px;
  border: 1px solid var(--c-border);
  background: color-mix(in oklab, var(--c-surface) 88%, transparent);
  white-space: pre-line;
}
.msg.user .bubble {
  background: color-mix(in oklab, var(--c-accent) 14%, var(--c-surface));
  border-color: color-mix(in oklab, var(--c-accent) 22%, var(--c-border));
}

.meta { margin-top: 6px; font-size: 11px; color: var(--c-muted); }

.composer {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 8px;
  padding: 10px;
  border-top: 1px solid var(--c-border);
}

.input {
  border: 1px solid var(--c-border);
  background: transparent;
  border-radius: 12px;
  padding: 10px 12px;
  outline: none;
}

.send {
  border: 1px solid color-mix(in oklab, var(--c-cta) 70%, var(--c-border));
  background: linear-gradient(180deg, color-mix(in oklab, var(--c-cta) 85%, transparent), color-mix(in oklab, var(--c-cta) 70%, transparent));
  color: #fff;
  padding: 10px 12px;
  border-radius: 12px;
  cursor: pointer;
  font-weight: 700;
}
</style>

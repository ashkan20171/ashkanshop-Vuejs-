import { defineStore } from 'pinia'
import { useProductsStore } from './useProductsStore'
import { useOrdersStore } from './useOrdersStore'

const LS_KEY = 'ashkan_chat_v1'

function nowISO() {
  try { return new Date().toISOString() } catch { return '' }
}

function safeParse(json, fallback) {
  try { return JSON.parse(json) ?? fallback } catch { return fallback }
}

// Very lightweight “brain”: rule-based + product/order lookup.
// It keeps things offline & safe until backend/LLM integration is ready.
function makeReply({ text, locale, products, orders }) {
  const t = (fa, en) => (locale === 'fa' ? fa : en)
  const q = (text || '').trim().toLowerCase()

  // greetings
  if (!q) return t('پیامت خالیه 🙂 یه سوال بپرس.', 'Your message is empty 🙂 Ask me something.')
  if (/(^|\b)(hi|hello|hey|سلام|درود)\b/.test(q)) {
    return t('سلام! 👋 چطور می‌تونم کمک کنم؟ می‌تونی درباره محصول، ارسال، مرجوعی یا سفارش بپرسی.',
             'Hi! 👋 How can I help? Ask about products, shipping, returns, or your order.')
  }

  // shipping / returns / payment
  if (/(ارسال|پست|delivery|shipping)/.test(q)) {
    return t('ارسال: سفارش‌های بالای حداقل مشخص، ارسال رایگان دارند. زمان تحویل معمولاً ۲ تا ۴ روز کاری است (دمو). در مرحله بعد به بک‌اند وصلش می‌کنیم.',
             'Shipping: orders above a minimum get free shipping. Delivery is usually 2–4 business days (demo). We’ll connect it to backend next.')
  }
  if (/(مرجوع|بازگشت|refund|return)/.test(q)) {
    return t('مرجوعی: تا ۷ روز امکان بازگشت دارید (دمو). محصول باید سالم و در بسته‌بندی اصلی باشد.',
             'Returns: you have 7 days to return (demo). Item must be unused and in original packaging.')
  }
  if (/(پرداخت|payment|کارت|زرین|stripe)/.test(q)) {
    return t('پرداخت: فعلاً دمو است. در بک‌اند می‌تونیم زرین‌پال/Stripe اضافه کنیم.',
             'Payment: currently demo. In backend we can add Stripe / local gateways.')
  }

  // order status by id
  const idMatch = q.match(/(order\s*#?\s*|سفارش\s*#?\s*)([a-z0-9\-]{4,})/i) || q.match(/\b([a-z0-9]{6,})\b/i)
  if (/(سفارش|order|پیگیری|tracking)/.test(q) && idMatch) {
    const id = idMatch[2] || idMatch[1]
    const found = (orders || []).find(o => String(o.id).toLowerCase().includes(String(id).toLowerCase()))
    if (found) {
      return t(`وضعیت سفارش ${found.id}: «${found.status || 'ثبت شده'}». مبلغ: ${found.total}$.`,
               `Order ${found.id} status: “${found.status || 'Placed'}”. Total: $${found.total}.`)
    }
    return t('شماره سفارشت رو پیدا نکردم. می‌تونی از صفحه «سفارش‌ها» هم چک کنی.',
             "I couldn't find that order id. You can also check it in the “Orders” page.")
  }

  // order tracking guidance (no id)
  if (/(سفارش|order|پیگیری|tracking)/.test(q) && !idMatch) {
    return t('برای پیگیری سفارش، کد سفارش را بفرست یا از صفحه /track-order استفاده کن.',
             'To track an order, send the order id or use /track-order.')
  }

  // invoice / print
  if (/(فاکتور|invoice|چاپ|print)/.test(q)) {
    return t('برای فاکتور، وارد صفحه /invoice/ORDER_ID شو (مثلاً /invoice/ord_xxx) و دکمه «چاپ» را بزن.',
             'For invoices, open /invoice/ORDER_ID (e.g. /invoice/ord_xxx) and click “Print”.')
  }

  // compare
  if (/(مقایسه|compare)/.test(q)) {
    return t('می‌تونی چند محصول را به مقایسه اضافه کنی و در صفحه /compare ویژگی‌ها را کنار هم ببینی.',
             'Add products to compare and view them side-by-side in /compare.')
  }

  // categories
  if (/(دسته|category|categories)/.test(q)) {
    return t('لیست دسته‌بندی‌ها در /categories است. اگر بگی دنبال چه چیزی هستی بهتر پیشنهاد می‌دم.',
             'Categories are listed at /categories. Tell me what you need for better suggestions.')
  }

  // product search
  if (/(محصول|product|کالا|قیمت|price|موجود)/.test(q) || q.length >= 3) {
    // pick up keywords (simple)
    const tokens = q
      .replace(/[^\p{L}\p{N}\s]/gu, ' ')
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 5)

    const list = (products || []).slice()
    const matches = list
      .map(p => {
        const hay = `${p.titleFa || ''} ${p.title || ''} ${p.category || ''}`.toLowerCase()
        const score = tokens.reduce((s, tok) => s + (hay.includes(tok) ? 1 : 0), 0)
        return { p, score }
      })
      .filter(x => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map(x => x.p)

    if (matches.length) {
      const lines = matches.map(p => {
        const name = locale === 'fa' ? (p.titleFa || p.title) : (p.title || p.titleFa)
        const price = p.price
        return `• ${name} — $${price}`
      }).join('\n')
      return t(`چندتا پیشنهاد نزدیک پیدا کردم:\n${lines}\n\nاگه دوست داری اسم دقیق‌تر یا دسته‌بندی رو بگو.`,
               `Here are a few close matches:\n${lines}\n\nTell me a more specific name or category.`)
    }
  }

  return t('متوجه نشدم دقیقاً منظورت چیه. درباره «ارسال»، «مرجوعی»، «قیمت محصول» یا «پیگیری سفارش» بپرس 🙂',
           "I didn't fully get that. Ask about shipping, returns, product price, or order tracking 🙂")
}

export const useChatBotStore = defineStore('chatbot', {
  state: () => ({
    open: false,
    messages: /** @type {{role:'user'|'bot', text:string, at:string}[]} */ ([]),
  }),
  getters: {
    hasMessages: (s) => s.messages.length > 0
  },
  actions: {
    hydrate() {
      const saved = safeParse(localStorage.getItem(LS_KEY), null)
      if (saved?.messages?.length) this.messages = saved.messages
    },
    persist() {
      localStorage.setItem(LS_KEY, JSON.stringify({ messages: this.messages.slice(-80) }))
    },
    toggle() { this.open = !this.open },
    openChat() { this.open = true },
    closeChat() { this.open = false },
    clear() { this.messages = []; this.persist() },

    send(text, locale = 'fa') {
      const trimmed = (text || '').trim()
      if (!trimmed) return

      this.messages.push({ role: 'user', text: trimmed, at: nowISO() })

      const productsStore = useProductsStore()
      const ordersStore = useOrdersStore()
      const reply = makeReply({
        text: trimmed,
        locale,
        products: productsStore.products,
        orders: ordersStore.orders
      })

      this.messages.push({ role: 'bot', text: reply, at: nowISO() })
      this.persist()
    }
  }
})

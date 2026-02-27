import { defineStore } from 'pinia'

const LS_KEY = 'ashkan.cart.v1'

function load() {
  try {
    const raw = localStorage.getItem(LS_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function save(items) {
  localStorage.setItem(LS_KEY, JSON.stringify(items))
}

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: load(), // {id, qty}
    coupon: ''
  }),
  getters: {
    count(state) {
      return state.items.reduce((s, it) => s + (it.qty || 0), 0)
    }
  },
  actions: {
    setCoupon(code) {
      this.coupon = (code || '').trim()
    },
    add(id, qty = 1) {
      const n = Math.max(1, Number(qty) || 1)
      const existing = this.items.find(i => i.id === id)
      if (existing) existing.qty += n
      else this.items.push({ id, qty: n })
      save(this.items)
    },
    remove(id) {
      this.items = this.items.filter(i => i.id !== id)
      save(this.items)
    },
    setQty(id, qty) {
      const n = Math.max(1, Number(qty) || 1)
      const existing = this.items.find(i => i.id === id)
      if (!existing) return
      existing.qty = n
      save(this.items)
    },
    clear() {
      this.items = []
      this.coupon = ''
      save(this.items)
    }
  }
})

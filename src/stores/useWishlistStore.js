import { defineStore } from 'pinia'

const LS_KEY = 'ashkan.wishlist.v1'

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

function save(ids) {
  localStorage.setItem(LS_KEY, JSON.stringify(ids))
}

export const useWishlistStore = defineStore('wishlist', {
  state: () => ({
    ids: load()
  }),
  getters: {
    has: (state) => (id) => state.ids.includes(id),
    count: (state) => state.ids.length
  },
  actions: {
    toggle(id) {
      if (this.ids.includes(id)) this.ids = this.ids.filter(x => x !== id)
      else this.ids.push(id)
      save(this.ids)
    },
    clear() {
      this.ids = []
      save(this.ids)
    }
  }
})

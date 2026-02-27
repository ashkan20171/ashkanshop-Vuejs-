import { defineStore } from 'pinia'

const KEY = 'ashkan.reviews.v1'

function load(){
  try{ return JSON.parse(localStorage.getItem(KEY) || '{}') } catch { return {} }
}
function save(map){
  try{ localStorage.setItem(KEY, JSON.stringify(map)) } catch {}
}

export const useReviewsStore = defineStore('reviews', {
  state: () => ({
    map: typeof window !== 'undefined' ? load() : {}
  }),
  getters: {
    list: (s) => (productId) => (s.map[productId] || []).slice().sort((a,b)=> (b.createdAt||0)-(a.createdAt||0)),
    avg: (s) => (productId) => {
      const r = s.map[productId] || []
      if (!r.length) return 0
      return r.reduce((sum,x)=>sum+(x.rating||0),0)/r.length
    },
    count: (s) => (productId) => (s.map[productId] || []).length
  },
  actions: {
    add(productId, { name, rating, text }){
      const item = {
        id: crypto?.randomUUID ? crypto.randomUUID() : String(Date.now()+Math.random()),
        name: (name || '').trim().slice(0, 40) || 'Guest',
        rating: Math.max(1, Math.min(5, Number(rating)||5)),
        text: (text || '').trim().slice(0, 600),
        createdAt: Date.now()
      }
      const arr = this.map[productId] || []
      arr.unshift(item)
      this.map[productId] = arr
      save(this.map)
    },
    remove(productId, reviewId){
      const arr = this.map[productId] || []
      const next = arr.filter(r => r.id !== reviewId)
      this.map[productId] = next
      save(this.map)
    },
    clear(productId){
      delete this.map[productId]
      save(this.map)
    }
  }
})

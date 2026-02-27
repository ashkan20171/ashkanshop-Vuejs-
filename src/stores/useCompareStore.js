import { defineStore } from 'pinia'

const KEY = 'ashkan.compare.v1'

function load(){
  try{ return JSON.parse(localStorage.getItem(KEY) || '[]') } catch { return [] }
}

export const useCompareStore = defineStore('compare', {
  state: () => ({
    ids: typeof window !== 'undefined' ? load() : []
  }),
  getters: {
    count: (s) => s.ids.length,
    has: (s) => (id) => s.ids.includes(id),
  },
  actions: {
    _save(){ try{ localStorage.setItem(KEY, JSON.stringify(this.ids)) } catch {} },
    toggle(id){
      const i = this.ids.indexOf(id)
      if (i >= 0) this.ids.splice(i, 1)
      else {
        // keep it simple: max 4 items
        if (this.ids.length >= 4) this.ids.shift()
        this.ids.push(id)
      }
      this._save()
    },
    remove(id){
      const i = this.ids.indexOf(id)
      if (i >= 0) { this.ids.splice(i, 1); this._save() }
    },
    clear(){ this.ids = []; this._save() }
  }
})

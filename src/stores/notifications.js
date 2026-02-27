import { defineStore } from 'pinia'

const KEY = 'ashkan.notifications.v1'

function nowISO(){ return new Date().toISOString() }

const seed = [
  {
    id: 'n1',
    title: { fa: 'به اشکان خوش آمدید', en: 'Welcome to Ashkan' },
    body: { fa: 'اگر سوالی دارید از چت‌بات پایین صفحه استفاده کنید.', en: 'If you need help, use the chatbot at the bottom right.' },
    ts: nowISO(),
    read: false,
  }
]

export const useNotificationsStore = defineStore('notifications', {
  state: () => ({
    list: load(),
  }),
  getters: {
    unreadCount: (s) => s.list.filter(x => !x.read).length,
  },
  actions: {
    push(payload){
      const n = {
        id: payload.id || ('n_' + Math.random().toString(16).slice(2)),
        title: payload.title,
        body: payload.body,
        ts: payload.ts || nowISO(),
        read: false,
      }
      this.list = [n, ...this.list].slice(0, 50)
      save(this.list)
      return n.id
    },
    markRead(id){
      const i = this.list.findIndex(x => x.id === id)
      if(i>=0){ this.list[i].read = true; save(this.list) }
    },
    markAllRead(){
      this.list = this.list.map(x => ({...x, read:true}))
      save(this.list)
    },
    clear(){
      this.list = []
      save(this.list)
    }
  }
})

function load(){
  try{
    const raw = localStorage.getItem(KEY)
    if(!raw) return seed
    const parsed = JSON.parse(raw)
    if(!Array.isArray(parsed)) return seed
    return parsed
  }catch{
    return seed
  }
}
function save(v){
  try{ localStorage.setItem(KEY, JSON.stringify(v)) }catch{}
}

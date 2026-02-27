import { defineStore } from 'pinia'
import { readJson, writeJson } from '../utils/storage'
import { uid } from '../utils/id'

const KEY = 'ashkan_shop_orders_v1'

export const useOrdersStore = defineStore('orders', {
  state: () => ({
    orders: readJson(KEY, [])
  }),
  getters: {
    byId: (s) => (id) => s.orders.find(o => o.id === id)
  },
  actions: {
    createOrder(payload) {
      const order = {
        id: uid('ord'),
        status: 'paid', // demo
        createdAt: new Date().toISOString(),
        ...payload
      }
      this.orders = [order, ...this.orders]
      writeJson(KEY, this.orders)
      return order
    },
    clearAll() {
      this.orders = []
      writeJson(KEY, this.orders)
    }
  }
})

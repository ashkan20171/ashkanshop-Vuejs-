import { defineStore } from 'pinia'
import { readJson, writeJson } from '../utils/storage'
import { uid } from '../utils/id'

const KEY = 'ashkan_shop_auth_v1'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    // demo auth: stores a user object, not tokens.
    user: readJson(KEY, null)
  }),
  getters: {
    isAuthed: s => !!s.user
  },
  actions: {
    login({ email, password }) {
      // demo: any non-empty password works; user is created if not exists
      if (!email || !password) throw new Error('INVALID')
      const nameFromEmail = email.split('@')[0] || 'User'
      this.user = {
        id: uid('u'),
        name: nameFromEmail.replace(/[^a-z0-9_\-\.]/gi, ''),
        email
      }
      writeJson(KEY, this.user)
    },
    logout() {
      this.user = null
      writeJson(KEY, null)
    },
    updateProfile(patch) {
      if (!this.user) return
      this.user = { ...this.user, ...patch }
      writeJson(KEY, this.user)
    }
  }
})

import { reactive, readonly } from 'vue'

const state = reactive({
  items: [] // {id, type, message}
})

let idSeq = 1

function push(message, type = 'info', timeoutMs = 2800) {
  const id = idSeq++
  state.items.push({ id, type, message })
  window.setTimeout(() => {
    const idx = state.items.findIndex(t => t.id === id)
    if (idx >= 0) state.items.splice(idx, 1)
  }, timeoutMs)
}

export default {
  install(app) {
    app.config.globalProperties.$toast = {
      info: (m) => push(m, 'info'),
      success: (m) => push(m, 'success'),
      error: (m) => push(m, 'error')
    }
    app.provide('toastState', readonly(state))
  }
}

export function useToastState() {
  return readonly(state)
}

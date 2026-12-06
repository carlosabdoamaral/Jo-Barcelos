import { reactive, readonly } from 'vue'

const KEY = 'consent.v1'
const state = reactive({ granted: false, decided: false })
const listeners: Array<(granted: boolean) => void> = []

function persist() {
  if (typeof window === 'undefined') return
  window.localStorage.setItem(KEY, JSON.stringify({ granted: state.granted }))
}

function decide(granted: boolean) {
  state.granted = granted
  state.decided = true
  persist()
  listeners.forEach((fn) => fn(granted))
}

export const consentStore = {
  state: readonly(state),
  /** Lê a decisão salva. Chamar só no cliente (mounted). Padrão: recusado. */
  load() {
    if (typeof window === 'undefined') return
    const raw = window.localStorage.getItem(KEY)
    if (!raw) return
    try {
      state.granted = JSON.parse(raw).granted === true
      state.decided = true
    } catch {
      window.localStorage.removeItem(KEY)
    }
  },
  accept() {
    decide(true)
  },
  reject() {
    decide(false)
  },
  onChange(fn: (granted: boolean) => void) {
    listeners.push(fn)
  },
}

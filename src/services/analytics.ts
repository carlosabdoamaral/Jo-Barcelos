import config from '../../site.config.ts'
import { consentStore } from '../stores/consent.store'

export type AnalyticsEvent =
  | 'click_whatsapp'
  | 'click_phone'
  | 'submit_form'
  | 'click_maps'
  | 'scroll_75'
  | 'click_cta_principal'

type Gtag = (...args: unknown[]) => void
declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: Gtag
  }
}

let loaded = false

/** Injeta o GA4 somente com consentimento e ID configurado. */
export function loadAnalytics(): boolean {
  if (loaded || typeof window === 'undefined') return loaded
  if (!consentStore.state.granted || !config.ga4Id) return false
  const s = document.createElement('script')
  s.async = true
  s.src = `https://www.googletagmanager.com/gtag/js?id=${config.ga4Id}`
  document.head.appendChild(s)
  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments)
  }
  window.gtag('js', new Date())
  window.gtag('config', config.ga4Id, { anonymize_ip: true })
  loaded = true
  return true
}

export function track(event: AnalyticsEvent, params: Record<string, unknown> = {}) {
  if (!loaded || typeof window === 'undefined' || !window.gtag) return
  window.gtag('event', event, params)
}

/** Dispara scroll_75 uma única vez. */
export function watchScroll75() {
  if (typeof window === 'undefined') return
  const onScroll = () => {
    const h = document.documentElement
    if ((h.scrollTop + window.innerHeight) / h.scrollHeight >= 0.75) {
      track('scroll_75')
      window.removeEventListener('scroll', onScroll)
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true })
}

export function initAnalytics() {
  consentStore.load()
  loadAnalytics()
  consentStore.onChange(() => loadAnalytics())
  watchScroll75()
}

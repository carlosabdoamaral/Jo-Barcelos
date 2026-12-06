import { beforeEach, describe, expect, it } from 'vitest'
import { consentStore } from '../../src/stores/consent.store'
import { loadAnalytics } from '../../src/services/analytics'

describe('consentimento e analytics', () => {
  beforeEach(() => localStorage.clear())

  it('padrão é recusado e não decidido', () => {
    expect(consentStore.state.granted).toBe(false)
    expect(consentStore.state.decided).toBe(false)
  })
  it('não carrega GA sem consentimento', () => {
    expect(loadAnalytics()).toBe(false)
    expect(document.querySelector('script[src*="googletagmanager"]')).toBeNull()
  })
  it('aceitar persiste a decisão', () => {
    consentStore.accept()
    expect(consentStore.state.granted).toBe(true)
    expect(JSON.parse(localStorage.getItem('consent.v1')!).granted).toBe(true)
  })
  it('não carrega GA sem ga4Id mesmo com consentimento', () => {
    consentStore.accept()
    expect(loadAnalytics()).toBe(false)
  })
})

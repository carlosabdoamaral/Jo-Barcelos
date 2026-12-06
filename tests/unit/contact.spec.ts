import { describe, expect, it } from 'vitest'
import { currentUtms, phoneLink, whatsappLink } from '../../src/services/contact'

describe('contact', () => {
  it('monta link do WhatsApp com mensagem', () => {
    expect(whatsappLink('5511999999999', 'Olá')).toBe('https://wa.me/5511999999999?text=Ol%C3%A1')
  })
  it('preserva UTMs no texto da mensagem', () => {
    const utms = currentUtms('?utm_source=ig&utm_campaign=lanc&x=1')
    expect(utms).toEqual(['utm_source=ig', 'utm_campaign=lanc'])
    expect(decodeURIComponent(whatsappLink('55', 'Oi', utms))).toContain(
      '[utm_source=ig utm_campaign=lanc]',
    )
  })
  it('limpa telefone', () => {
    expect(phoneLink('+55 (11) 9999-0000')).toBe('tel:+551199990000')
  })
})

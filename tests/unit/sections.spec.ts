import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import site from '../../content/site.json'
import type { SiteContent } from '../../src/types/content'
import { activeSections } from '../../src/config/sections'
import HeroSection from '../../src/components/sections/HeroSection.vue'
import TestimonialsSection from '../../src/components/sections/TestimonialsSection.vue'
import { buildJsonLd } from '../../src/services/seo'

const s = site as SiteContent

describe('seções', () => {
  it('omite seções sem dados', () => {
    const ids = activeSections({ ...s, depoimentos: [], faq: [] }).map((x) => x.id)
    expect(ids).not.toContain('depoimentos')
    expect(ids).not.toContain('faq')
    expect(ids[0]).toBe('hero')
  })
  it('hero renderiza o título do site.json', () => {
    const w = mount(HeroSection)
    expect(w.find('h1').text()).toBe(s.hero.titulo)
  })
  it('depoimentos não renderiza sem dados', () => {
    const w = mount(TestimonialsSection)
    expect(w.find('section').exists()).toBe(s.depoimentos.length > 0)
  })
  it('JSON-LD usa o schemaType e inclui FAQPage', () => {
    const ld = buildJsonLd(s)
    expect(ld[0]['@type']).toBe(s.schemaType)
    expect(ld.some((g) => g['@type'] === 'FAQPage')).toBe(true)
  })
})

describe('conteúdo', () => {
  it('não expõe endereço', () => {
    expect(s.localizacao.endereco).toBe('')
  })
  it('não contém travessão', () => {
    expect(JSON.stringify(site)).not.toContain('\u2014')
  })
})

import type { Component } from 'vue'
import type { SiteContent } from '../types/content'
import HeroSection from '../components/sections/HeroSection.vue'
import ValueSection from '../components/sections/ValueSection.vue'
import ServicesSection from '../components/sections/ServicesSection.vue'
import AboutSection from '../components/sections/AboutSection.vue'
import DifferentialsSection from '../components/sections/DifferentialsSection.vue'
import TestimonialsSection from '../components/sections/TestimonialsSection.vue'
import FaqSection from '../components/sections/FaqSection.vue'
import LocationSection from '../components/sections/LocationSection.vue'
import ContactSection from '../components/sections/ContactSection.vue'
import ImpactSection from '../components/sections/ImpactSection.vue'
import StepsSection from '../components/sections/StepsSection.vue'
import TalksSection from '../components/sections/TalksSection.vue'

export interface SectionEntry {
  id: string
  component: Component
  enabled: boolean
  /** Seção só renderiza se houver dados. */
  hasData: (s: SiteContent) => boolean
}

// Ordem de renderização da página inicial. O rodapé fica no App.vue.
export const sections: SectionEntry[] = [
  { id: 'hero', component: HeroSection, enabled: true, hasData: (s) => !!s.hero.titulo },
  {
    id: 'proposta',
    component: ValueSection,
    enabled: true,
    hasData: (s) => s.proposta.itens.length > 0,
  },
  {
    id: 'servicos',
    component: ServicesSection,
    enabled: true,
    hasData: (s) => s.servicos.length > 0,
  },
  { id: 'impacto', component: ImpactSection, enabled: true, hasData: (s) => !!s.impacto },
  { id: 'como-agendar', component: StepsSection, enabled: true, hasData: (s) => !!s.passos },
  { id: 'sobre', component: AboutSection, enabled: true, hasData: (s) => !!s.sobre.texto },
  {
    id: 'diferenciais',
    component: DifferentialsSection,
    enabled: true,
    hasData: (s) => s.diferenciais.length > 0,
  },
  {
    id: 'depoimentos',
    component: TestimonialsSection,
    enabled: true,
    hasData: (s) => s.depoimentos.length > 0,
  },
  { id: 'palestras', component: TalksSection, enabled: true, hasData: (s) => !!s.palestras },
  { id: 'faq', component: FaqSection, enabled: true, hasData: (s) => s.faq.length > 0 },
  {
    id: 'localizacao',
    component: LocationSection,
    enabled: true,
    hasData: (s) => !!s.localizacao.endereco,
  },
  { id: 'contato', component: ContactSection, enabled: true, hasData: (s) => !!s.ctaFinal },
]

export function activeSections(s: SiteContent) {
  return sections.filter((x) => x.enabled && x.hasData(s))
}

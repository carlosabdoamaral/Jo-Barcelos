import type { ResolvableMeta, UseHeadInput } from '@unhead/vue'
import config from '../../site.config.ts'
import type { SiteContent } from '../types/content'

export function canonicalUrl(path = '/') {
  const base = config.customDomain ? `https://${config.customDomain}` : config.siteUrl
  return `${base}${path === '/' ? '/' : path}`
}

/** JSON-LD do negócio + FAQPage, a partir do site.json. */
export function buildJsonLd(s: SiteContent) {
  const l = s.localizacao
  const business: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': s.schemaType,
    name: s.empresa.nome,
    description: s.empresa.descricao,
    url: canonicalUrl('/'),
    // Endereço completo só entra se estiver no site.json (aqui ele é omitido por segurança).
    address: {
      '@type': 'PostalAddress',
      ...(l.endereco && { streetAddress: l.endereco, postalCode: l.cep }),
      addressLocality: l.cidade,
      addressRegion: l.uf,
      addressCountry: 'BR',
    },
    areaServed: l.cidade,
    openingHours: s.horarios.map((h) => `${h.codigo ?? h.dias} ${h.abre}-${h.fecha}`),
  }
  if (s.contato.telefone) business.telephone = s.contato.telefone
  if (s.contato.email) business.email = s.contato.email
  if (s.contato.instagram) business.sameAs = [s.contato.instagram]

  const graph: Record<string, unknown>[] = [business]
  if (s.faq.length) {
    graph.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: s.faq.map((f) => ({
        '@type': 'Question',
        name: f.pergunta,
        acceptedAnswer: { '@type': 'Answer', text: f.resposta },
      })),
    })
  }
  return graph
}

/** Objeto para useHead (@unhead/vue). */
export function buildHead(s: SiteContent, path = '/', title = s.seo.titulo): UseHeadInput {
  const url = canonicalUrl(path)
  const meta: ResolvableMeta[] = [
    { name: 'description', content: s.seo.descricao },
    { property: 'og:type', content: 'website' },
    { property: 'og:title', content: title },
    { property: 'og:description', content: s.seo.descricao },
    { property: 'og:url', content: url },
    { property: 'og:locale', content: config.locale.replace('-', '_') },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: title },
    { name: 'twitter:description', content: s.seo.descricao },
  ]
  if (config.noindex) meta.push({ name: 'robots', content: 'noindex, nofollow' })
  if (s.seo.imagemOg) {
    // Caminho relativo vira URL absoluta no domínio do site.
    const img = /^https?:/.test(s.seo.imagemOg)
      ? s.seo.imagemOg
      : canonicalUrl('/' + s.seo.imagemOg)
    meta.push({ property: 'og:image', content: img })
    meta.push({ name: 'twitter:image', content: img })
  }
  return {
    title,
    htmlAttrs: { lang: config.locale },
    link: [{ rel: 'canonical' as const, href: url }],
    meta,
    script: buildJsonLd(s).map((g) => ({
      type: 'application/ld+json',
      innerHTML: JSON.stringify(g),
    })),
  }
}

import config from '../../site.config.ts'

const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content']

/** Lê UTMs da URL atual (só no cliente). */
export function currentUtms(search = typeof window === 'undefined' ? '' : window.location.search) {
  const p = new URLSearchParams(search)
  return UTM_KEYS.filter((k) => p.get(k)).map((k) => `${k}=${p.get(k)}`)
}

/** Link wa.me com a mensagem padrão e UTMs preservadas como texto. */
export function whatsappLink(numero: string, mensagem = '', utms: string[] = []) {
  const texto = utms.length ? `${mensagem}\n\n[${utms.join(' ')}]` : mensagem
  const q = texto ? `?text=${encodeURIComponent(texto)}` : ''
  return `https://wa.me/${numero}${q}`
}

export function phoneLink(telefone: string) {
  return `tel:${telefone.replace(/[^\d+]/g, '')}`
}

export const formspreeEndpoint = config.formspreeId
  ? `https://formspree.io/f/${config.formspreeId}`
  : ''

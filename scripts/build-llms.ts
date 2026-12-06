// Gera public/llms.txt e public/robots.txt a partir de content/site.json e site.config.ts.
import { readFileSync, writeFileSync } from 'node:fs'
import config from '../site.config.ts'

const s = JSON.parse(readFileSync('content/site.json', 'utf8'))
const l = s.localizacao
const out: string[] = []

out.push(`# ${s.empresa.nome}`, '', `> ${s.empresa.descricao}`, '')
const local = [l.endereco, l.bairro, l.uf ? `${l.cidade} - ${l.uf}` : l.cidade, l.cep].filter(Boolean)
out.push('## Localização', local.join(', '), '')
out.push('## Serviços')
for (const sv of s.servicos)
  out.push(`- ${sv.nome}: ${sv.descricao}${sv.preco ? ` (${sv.preco})` : ''}`)
out.push('', '## Horários')
for (const h of s.horarios) out.push(`- ${h.dias}: ${h.abre} às ${h.fecha}`)
out.push('', '## Contato')
if (s.contato.whatsapp) out.push(`- WhatsApp: https://wa.me/${s.contato.whatsapp}`)
if (s.contato.telefone) out.push(`- Telefone: ${s.contato.telefone}`)
if (s.contato.email) out.push(`- E-mail: ${s.contato.email}`)
if (s.contato.instagram) out.push(`- Instagram: ${s.contato.instagram}`)
out.push('', '## Perguntas frequentes')
for (const f of s.faq) out.push(`- ${f.pergunta} ${f.resposta}`)
out.push(
  '',
  '## Links',
  `- Site: ${config.siteUrl}/`,
  `- Privacidade: ${config.siteUrl}/privacidade`,
  '',
)

writeFileSync('public/llms.txt', out.join('\n'))
console.log('llms.txt gerado')

// robots.txt com o sitemap da URL pública.
const base = config.customDomain ? `https://${config.customDomain}` : config.siteUrl
// Em demonstração (noindex) o rastreio continua liberado para o robô ler o meta noindex, mas sem sitemap.
const sitemapLine = config.noindex ? '' : `\nSitemap: ${base}/sitemap.xml\n`
writeFileSync('public/robots.txt', `User-agent: *\nAllow: /\n${sitemapLine}`)
console.log('robots.txt gerado')

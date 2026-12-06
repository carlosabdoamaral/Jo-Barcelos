// Gera dist/sitemap.xml após o build estático.
import { writeFileSync } from 'node:fs'
import config from '../site.config.ts'

const routes = ['/', '/privacidade']
const today = new Date().toISOString().slice(0, 10)
const base = config.customDomain ? `https://${config.customDomain}` : config.siteUrl
const urls = routes
  .map((r) => `  <url><loc>${base}${r === '/' ? '/' : r}</loc><lastmod>${today}</lastmod></url>`)
  .join('\n')

writeFileSync(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
)
console.log('sitemap.xml gerado')

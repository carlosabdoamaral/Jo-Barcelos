import { expect, test } from '@playwright/test'
import site from '../../content/site.json' with { type: 'json' }

test('página inicial renderiza hero, CTA e seções', async ({ page }) => {
  await page.goto('./')
  await expect(page.locator('h1')).toHaveText(site.hero.titulo)
  await expect(page.locator('h1')).toHaveCount(1)
  await expect(page.getByRole('link', { name: site.hero.cta }).first()).toHaveAttribute(
    'href',
    /wa\.me/,
  )
  await expect(page.locator('#faq details')).toHaveCount(site.faq.length)
  await expect(page.locator('#depoimentos')).toHaveCount(site.depoimentos.length ? 1 : 0)
})

test('sem GA4: não mostra aviso de cookies nem carrega GA', async ({ page }) => {
  await page.goto('./')
  await expect(page.getByRole('dialog', { name: 'Aviso de cookies' })).toHaveCount(0)
  await expect(page.locator('script[src*="googletagmanager"]')).toHaveCount(0)
})

test('cada serviço abre o WhatsApp com a própria mensagem', async ({ page }) => {
  await page.goto('./')
  for (const s of site.servicos) {
    const link = page.getByRole('link', { name: `Agendar ${s.nome} pelo WhatsApp` })
    await expect(link).toHaveAttribute(
      'href',
      new RegExp(encodeURIComponent(s.nome.split(' ')[0]), 'i'),
    )
  }
})

test('página de privacidade existe', async ({ page }) => {
  await page.goto('./privacidade')
  await expect(page.locator('h1')).toHaveText('Política de privacidade')
})

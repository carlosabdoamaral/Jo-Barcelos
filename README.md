# landing-template

Template de landing page estática (Vue 3 + TypeScript + Vite + vite-ssg) publicada no GitHub Pages. Base da Fábrica de Landing Pages.

## O que é

| Item      | Descrição                                                                     |
| --------- | ----------------------------------------------------------------------------- |
| Stack     | Vue 3, `vue-facing-decorator`, `vite-ssg`, `@unhead/vue`, `vite-plugin-pwa`   |
| Conteúdo  | 100% em `content/site.json` (empresa fictícia "Empresa Exemplo")              |
| SEO       | HTML pré-renderizado, metas, JSON-LD, `sitemap.xml`, `robots.txt`, `llms.txt` |
| LGPD      | GA4 só após consentimento, página `/privacidade`                              |
| Qualidade | ESLint, Prettier, `vue-tsc`, Vitest, Playwright, Lighthouse CI                |
| Sem       | Pinia, Tailwind, banco de dados, backend                                      |

## Como usar o template

| Passo | Ação                                                                              |
| ----- | --------------------------------------------------------------------------------- |
| 1     | No GitHub, **Use this template** para criar o repositório do cliente              |
| 2     | Rode o prompt canônico (`prompts/prompt-canonico-landing-page.md`) no Claude Code |
| 3     | Os agentes preenchem `content/site.json`, `design/tokens.json` e `site.config.ts` |
| 4     | `npm run build` e push na `main`                                                  |

## Comandos

| Comando                                   | Descrição                               |
| ----------------------------------------- | --------------------------------------- |
| `npm ci`                                  | Instala dependências (Node da `.nvmrc`) |
| `npm run dev`                             | Desenvolvimento local                   |
| `npm run build`                           | Build estático em `dist/`               |
| `npm run preview`                         | Serve o build                           |
| `npm run lint` · `typecheck` · `validate` | Qualidade e conteúdo                    |
| `npm run test` · `test:e2e`               | Testes unitários e smoke                |
| `npm run lhci`                            | Lighthouse (após `build`)               |

## Como publicar

| Passo | Ação                                                           |
| ----- | -------------------------------------------------------------- |
| 1     | Settings > Pages > Source: **GitHub Actions**                  |
| 2     | Ajuste `siteUrl` e `basePath` (`/<repo>/`) em `site.config.ts` |
| 3     | Push na `main`: `deploy.yml` builda e publica                  |

## Domínio próprio

| Passo | Ação                                                                                                |
| ----- | --------------------------------------------------------------------------------------------------- |
| 1     | Em `site.config.ts`: `customDomain: 'www.exemplo.com.br'`, `basePath: '/'`, `siteUrl` com o domínio |
| 2     | No DNS: `CNAME www` apontando para `<usuario>.github.io`                                            |
| 3     | Em `lighthouserc.json`, troque a URL para `http://localhost:4174/`                                  |
| 4     | Push: o deploy gera o arquivo `CNAME`                                                               |
| 5     | Settings > Pages: marque **Enforce HTTPS**                                                          |

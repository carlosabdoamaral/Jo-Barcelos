# CLAUDE.md

Template base da Fábrica de Landing Pages (`prompts/prompt-canonico-landing-page.md`).

**Para criar um site de cliente, use o prompt canônico e preencha apenas `content/`, `design/` e `site.config.ts`.**

## Arquitetura

| Camada       | Onde                     | Papel                                                                                  |
| ------------ | ------------------------ | -------------------------------------------------------------------------------------- |
| Conteúdo     | `content/site.json`      | Todo texto do site. Validado por `schemas/site.schema.json`                            |
| Design       | `design/tokens.json`     | Cores, tipografia, espaçamento. `scripts/build-tokens.ts` gera `src/styles/tokens.css` |
| Configuração | `site.config.ts`         | URL, base path, domínio, GA4, Formspree                                                |
| Stores       | `src/stores/*.store.ts`  | Objeto `reactive` singleton + ações. `content.store` importa o JSON estaticamente      |
| Serviços     | `src/services/`          | `analytics` (GA4 com consentimento), `contact` (wa.me, UTMs), `seo` (metas e JSON-LD)  |
| Seções       | `src/config/sections.ts` | Ordem, `enabled` e regra de dados. Seção sem dados não renderiza                       |
| Páginas      | `src/pages/`             | `index.vue` (seções) e `privacidade.vue`                                               |
| Renderização | `vite-ssg`               | HTML pré-renderizado em `dist/` (legível sem JavaScript)                               |
| Agentes      | `.claude/agents/`        | Time da fábrica (pesquisador, estrategista, copywriter...)                             |

Componentes são classes com `vue-facing-decorator` (`@Component`, `@Prop`, `@Setup`, `toNative`), com decorators legados (`experimentalDecorators` e `oxc.decorator.legacy` no Vite).

## Regras invioláveis

1. Não inventar fatos (depoimentos, avaliações, números, prêmios). Sem avaliações reais, `depoimentos` fica vazio e a seção some.
2. Sem Pinia, Vuex, Tailwind, banco de dados ou backend.
3. Nenhum texto de empresa dentro de componentes.
4. Sem travessões (—) nos textos do site. `npm run validate` bloqueia.
5. Português do Brasil em todo conteúdo visível.
6. `window`, `document` e `localStorage` apenas em `mounted` (a pré-renderização roda em Node).

## Comandos

| Comando                   | O que faz                                                                        |
| ------------------------- | -------------------------------------------------------------------------------- |
| `npm run dev`             | Servidor local (gera tokens antes)                                               |
| `npm run build`           | `validate` + tokens + `llms.txt`/`robots.txt` + `vite-ssg build` + `sitemap.xml` |
| `npm run preview`         | Serve `dist/` em `/landing-template/`                                            |
| `npm run lint` / `format` | ESLint / Prettier                                                                |
| `npm run typecheck`       | `vue-tsc --noEmit`                                                               |
| `npm run validate`        | Valida `site.json` e `tokens.json`                                               |
| `npm run test`            | Vitest                                                                           |
| `npm run test:e2e`        | Playwright (faz build e sobe `vite preview`)                                     |
| `npm run lhci`            | Lighthouse CI mobile sobre `dist/` (rode `build` antes)                          |

## Observações

- `lighthouserc.json` usa a URL `http://localhost:4174/landing-template/`. Com domínio próprio (`basePath: '/'`), troque para `http://localhost:4174/`.
- Dependências fora da lista original, necessárias: `vue-router` (rotas do `vite-ssg`), `beasties` (CSS crítico), `ajv` (validação), `tsx` (scripts TS).

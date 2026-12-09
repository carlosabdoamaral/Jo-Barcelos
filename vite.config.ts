import { defineConfig } from 'vitest/config'
import vue from '@vitejs/plugin-vue'
import { VitePWA } from 'vite-plugin-pwa'
import site from './content/site.json' with { type: 'json' }
import config from './site.config.ts'

export default defineConfig({
  base: config.basePath,
  // vue-facing-decorator: decorators legados (experimentalDecorators) transpilados pelo oxc.
  oxc: { decorator: { legacy: true } },
  // Pacote CJS: embutido no bundle SSR do vite-ssg.
  ssr: { noExternal: ['vue-facing-decorator'] },
  plugins: [
    vue(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'robots.txt', 'llms.txt'],
      manifest: {
        name: site.empresa.nome,
        short_name: site.empresa.nome,
        description: site.seo.descricao,
        lang: config.locale,
        theme_color: '#F7F1E8',
        background_color: '#F7F1E8',
        display: 'standalone',
        icons: [{ src: 'favicon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' }],
      },
    }),
  ],
  ssgOptions: {
    script: 'async',
    formatting: 'minify',
    dirStyle: 'nested',
    beastiesOptions: { publicPath: config.basePath },
  },
  test: {
    environment: 'jsdom',
    include: ['tests/unit/**/*.spec.ts'],
  },
})

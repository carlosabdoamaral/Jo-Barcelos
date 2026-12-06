<template>
  <a class="skip" href="#conteudo">Pular para o conteúdo</a>
  <SiteHeader />
  <RouterView />
  <FooterSection />
  <WhatsAppFloat />
  <CookieBanner v-if="temAnalytics" />
</template>

<script lang="ts">
import { Component, Vue, toNative } from 'vue-facing-decorator'
import FooterSection from './components/sections/FooterSection.vue'
import WhatsAppFloat from './components/ui/WhatsAppFloat.vue'
import CookieBanner from './components/ui/CookieBanner.vue'
import SiteHeader from './components/ui/SiteHeader.vue'
import config from '../site.config.ts'
import { initAnalytics } from './services/analytics'

@Component({ components: { SiteHeader, FooterSection, WhatsAppFloat, CookieBanner } })
class App extends Vue {
  // Sem GA4 configurado não há cookies de análise, então o aviso não aparece.
  temAnalytics = !!config.ga4Id
  mounted() {
    initAnalytics()
  }
}
export default toNative(App)
</script>

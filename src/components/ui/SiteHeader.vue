<template>
  <header :class="['header', { 'header--solid': solid }]">
    <div class="container header__inner">
      <RouterLink to="/" class="header__brand">{{ site.empresa.nome }}</RouterLink>
      <nav class="header__nav" aria-label="Principal">
        <a href="#servicos">Atendimentos</a>
        <a href="#sobre">Sobre</a>
        <a v-if="site.palestras" href="#palestras">Palestras</a>
        <a href="#faq">Dúvidas</a>
      </nav>
      <a class="btn btn--primary btn--sm" :href="link" target="_blank" rel="noopener" @click="onCta"
        >Agendar</a
      >
    </div>
  </header>
</template>

<script lang="ts">
import { Component, Vue, toNative } from 'vue-facing-decorator'
import { contentStore } from '../../stores/content.store'
import { currentUtms, whatsappLink } from '../../services/contact'
import { track } from '../../services/analytics'

@Component
class SiteHeader extends Vue {
  utms: string[] = []
  solid = false
  get site() {
    return contentStore.site
  }
  get link() {
    const c = this.site.contato
    return whatsappLink(c.whatsapp, c.mensagemWhatsapp, this.utms)
  }
  // Método (e não arrow function de classe) para o Vue ligar ao proxy reativo.
  onScroll() {
    this.solid = window.scrollY > 40
  }
  mounted() {
    this.utms = currentUtms()
    this.onScroll()
    window.addEventListener('scroll', this.onScroll, { passive: true })
  }
  beforeUnmount() {
    window.removeEventListener('scroll', this.onScroll)
  }
  onCta() {
    track('click_whatsapp', { origem: 'cabecalho' })
  }
}
export default toNative(SiteHeader)
</script>

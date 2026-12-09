<template>
  <section id="inicio" :class="['hero', { 'hero--foto': foto }]">
    <span v-if="!foto" class="hero__mono" aria-hidden="true">{{ monograma }}</span>
    <div class="container hero__inner">
      <div class="hero__text">
        <p v-if="site.hero.eyebrow" class="eyebrow hero__eyebrow">{{ site.hero.eyebrow }}</p>
        <h1 class="hero__title">
          {{ inicio }} <em>{{ fim }}</em>
        </h1>
        <span class="hero__rule" aria-hidden="true"></span>
        <p class="hero__subtitle">{{ site.hero.subtitulo }}</p>
        <div class="hero__actions">
          <BaseButton :href="link" external @click="onCta">{{ site.hero.cta }}</BaseButton>
          <BaseButton v-if="site.hero.ctaSecundario" href="#servicos" variant="secondary">{{
            site.hero.ctaSecundario
          }}</BaseButton>
        </div>
      </div>
      <figure v-if="foto" class="hero__photo">
        <img
          :src="foto"
          :srcset="srcset"
          sizes="(min-width: 900px) 40vw, 90vw"
          :alt="site.hero.imagemAlt ?? ''"
          width="800"
          height="1067"
          fetchpriority="high"
          decoding="async"
        />
      </figure>
    </div>
    <a class="hero__scroll" href="#proposta" aria-label="Rolar para o conteúdo"></a>
  </section>
</template>

<script lang="ts">
import { Component, Vue, toNative } from 'vue-facing-decorator'
import { contentStore } from '../../stores/content.store'
import BaseButton from '../ui/BaseButton.vue'
import { currentUtms, whatsappLink } from '../../services/contact'
import { track } from '../../services/analytics'

@Component({ components: { BaseButton } })
class HeroSection extends Vue {
  utms: string[] = []
  get site() {
    return contentStore.site
  }
  /** Última palavra do título ganha destaque em itálico. */
  get inicio() {
    const t = this.site.hero.titulo
    const i = t.lastIndexOf(' ')
    return i > 0 ? t.slice(0, i) : ''
  }
  get fim() {
    const t = this.site.hero.titulo
    const i = t.lastIndexOf(' ')
    return i > 0 ? t.slice(i + 1) : t
  }
  /** Foto do hero, com caminho relativo à base do site. */
  get foto() {
    const img = this.site.hero.imagem
    return img ? import.meta.env.BASE_URL + img : ''
  }
  /** Versão menor (-480) para celular, quando o arquivo segue o padrão nome-800. */
  get srcset() {
    const f = this.foto
    return f.includes('-800.') ? `${f.replace('-800.', '-480.')} 480w, ${f} 800w` : ''
  }
  get monograma() {
    return this.site.empresa.nome
      .split(' ')
      .map((p) => p[0])
      .join('')
  }
  get link() {
    const c = this.site.contato
    return whatsappLink(c.whatsapp, c.mensagemWhatsapp, this.utms)
  }
  mounted() {
    this.utms = currentUtms()
  }
  onCta() {
    track('click_cta_principal', { origem: 'hero' })
    track('click_whatsapp', { origem: 'hero' })
  }
}
export default toNative(HeroSection)
</script>

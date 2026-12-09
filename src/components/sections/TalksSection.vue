<template>
  <section v-if="p" id="palestras" class="section section--alt talks">
    <div class="container">
      <p v-if="p.eyebrow" class="eyebrow">{{ p.eyebrow }}</p>
      <h2 class="section__title">{{ p.titulo }}</h2>
      <p class="section__lead">{{ p.texto }}</p>
      <ol class="talks__list">
        <li v-for="t in p.temas" :key="t.titulo" class="talks__item reveal">
          <h3>{{ t.titulo }}</h3>
          <p>{{ t.texto }}</p>
        </li>
      </ol>
      <a class="btn btn--secondary" :href="link" target="_blank" rel="noopener" @click="onClick">{{
        p.cta
      }}</a>
    </div>
  </section>
</template>

<script lang="ts">
import { Component, Vue, toNative } from 'vue-facing-decorator'
import { contentStore } from '../../stores/content.store'
import { currentUtms, whatsappLink } from '../../services/contact'
import { track } from '../../services/analytics'

@Component
class TalksSection extends Vue {
  utms: string[] = []
  get p() {
    return contentStore.site.palestras
  }
  get link() {
    const c = contentStore.site.contato
    return whatsappLink(c.whatsapp, this.p?.mensagemWhatsapp ?? c.mensagemWhatsapp, this.utms)
  }
  mounted() {
    this.utms = currentUtms()
  }
  onClick() {
    track('click_whatsapp', { origem: 'palestras' })
  }
}
export default toNative(TalksSection)
</script>

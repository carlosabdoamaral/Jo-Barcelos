<template>
  <section v-if="cta" id="contato" class="final">
    <div class="container final__inner">
      <h2 class="final__title">{{ cta.titulo }}</h2>
      <p class="final__text">{{ cta.texto }}</p>
      <ul class="final__hours">
        <li v-for="h in site.horarios" :key="h.dias">
          <span>{{ h.dias }}</span> {{ h.abre.replace(':00', 'h') }} às
          {{ h.fecha.replace(':00', 'h') }}
        </li>
      </ul>
      <a class="btn btn--dark" :href="link" target="_blank" rel="noopener" @click="onClick">{{
        cta.cta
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
class ContactSection extends Vue {
  utms: string[] = []
  get site() {
    return contentStore.site
  }
  get cta() {
    return this.site.ctaFinal
  }
  get link() {
    const c = this.site.contato
    return whatsappLink(c.whatsapp, c.mensagemWhatsapp, this.utms)
  }
  mounted() {
    this.utms = currentUtms()
  }
  onClick() {
    track('click_whatsapp', { origem: 'cta_final' })
  }
}
export default toNative(ContactSection)
</script>

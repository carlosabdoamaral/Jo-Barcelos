<template>
  <section id="servicos" class="section section--alt">
    <div class="container">
      <p class="eyebrow">{{ secao.eyebrow }}</p>
      <h2 class="section__title">{{ secao.titulo }}</h2>
      <ul :class="['services', { 'services--single': site.servicos.length === 1 }]">
        <li
          v-for="(s, i) in site.servicos"
          :key="s.nome"
          :class="['service', 'reveal', { 'service--featured': s.destaque }]"
        >
          <span class="service__num" aria-hidden="true">{{ String(i + 1).padStart(2, '0') }}</span>
          <h3 class="service__name">{{ s.nome }}</h3>
          <p class="service__meta">
            <span v-if="s.duracao">{{ s.duracao }}</span>
            <span v-if="s.formato">{{ s.formato }}</span>
          </p>
          <p class="service__desc">{{ s.descricao }}</p>
          <p v-if="s.preco" class="service__price">{{ s.preco }}</p>
          <a
            class="btn btn--primary"
            :href="link(s.mensagemWhatsapp)"
            target="_blank"
            rel="noopener"
            :aria-label="`Agendar ${s.nome} pelo WhatsApp`"
            @click="onClick(s.nome)"
            >Agendar</a
          >
        </li>
      </ul>
    </div>
  </section>
</template>

<script lang="ts">
import { Component, Vue, toNative } from 'vue-facing-decorator'
import { contentStore } from '../../stores/content.store'
import { currentUtms, whatsappLink } from '../../services/contact'
import { track } from '../../services/analytics'

@Component
class ServicesSection extends Vue {
  utms: string[] = []
  get site() {
    return contentStore.site
  }
  get secao() {
    return (
      this.site.servicosSecao ?? { eyebrow: 'Atendimentos', titulo: 'Escolha por onde começar.' }
    )
  }
  link(mensagem?: string) {
    const c = this.site.contato
    return whatsappLink(c.whatsapp, mensagem ?? c.mensagemWhatsapp, this.utms)
  }
  mounted() {
    this.utms = currentUtms()
  }
  onClick(servico: string) {
    track('click_whatsapp', { origem: 'servico', servico })
  }
}
export default toNative(ServicesSection)
</script>

<template>
  <main id="conteudo" class="section section--light page">
    <div class="container narrow">
      <h1>Política de privacidade</h1>
      <p>
        Esta política explica como {{ site.empresa.nome }} trata dados pessoais neste site e no
        atendimento pelo WhatsApp, conforme a Lei Geral de Proteção de Dados (Lei 13.709/2018).
      </p>
      <h2>Este site</h2>
      <p>
        O site não usa cookies de análise nem de publicidade e não coleta dados pessoais. Os botões
        de agendamento apenas abrem o WhatsApp com uma mensagem pronta.
      </p>
      <h2>Atendimento pelo WhatsApp</h2>
      <p>
        Quando você conversa pelo WhatsApp, usamos seu nome, telefone e o horário escolhido apenas
        para agendar e lembrar o seu atendimento. Parte das respostas pode ser feita por um
        assistente automático, que usa inteligência artificial para entender a sua mensagem e
        consultar a agenda. O conteúdo das conversas é apagado periodicamente e nunca é usado para
        outra finalidade.
      </p>
      <h2>Seus direitos</h2>
      <p>
        Você pode pedir acesso, correção ou exclusão dos seus dados a qualquer momento, pelo próprio
        WhatsApp.
      </p>
      <h2>Controlador</h2>
      <p>{{ site.empresa.nome }}, {{ site.localizacao.cidade }}.</p>
      <p><RouterLink to="/">Voltar para a página inicial</RouterLink></p>
    </div>
  </main>
</template>

<script lang="ts">
import { Component, Setup, Vue, toNative } from 'vue-facing-decorator'
import { useHead } from '@unhead/vue'
import { contentStore } from '../stores/content.store'
import { buildHead } from '../services/seo'

@Component
class PrivacidadePage extends Vue {
  @Setup(() =>
    useHead(
      buildHead(
        contentStore.site,
        '/privacidade',
        `Privacidade | ${contentStore.site.empresa.nome}`,
      ),
    ),
  )
  head!: unknown

  get site() {
    return contentStore.site
  }
}
export default toNative(PrivacidadePage)
</script>

<template>
  <a
    v-if="link"
    class="wa-float"
    :href="link"
    target="_blank"
    rel="noopener"
    :aria-label="`WhatsApp de ${nome}`"
    @click="onClick"
  >
    <BaseIcon name="chat" :size="28" />
  </a>
</template>

<script lang="ts">
import { Component, Vue, toNative } from 'vue-facing-decorator'
import BaseIcon from './BaseIcon.vue'
import { contentStore } from '../../stores/content.store'
import { currentUtms, whatsappLink } from '../../services/contact'
import { track } from '../../services/analytics'

@Component({ components: { BaseIcon } })
class WhatsAppFloat extends Vue {
  utms: string[] = []
  get nome() {
    return contentStore.site.empresa.nome
  }
  get link() {
    const c = contentStore.site.contato
    return c.whatsapp ? whatsappLink(c.whatsapp, c.mensagemWhatsapp, this.utms) : ''
  }
  mounted() {
    this.utms = currentUtms()
  }
  onClick() {
    track('click_whatsapp', { origem: 'flutuante' })
  }
}
export default toNative(WhatsAppFloat)
</script>

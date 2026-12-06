<template>
  <div v-if="visible" class="cookie" role="dialog" aria-live="polite" aria-label="Aviso de cookies">
    <p>
      Usamos cookies de análise somente com a sua permissão.
      <RouterLink to="/privacidade">Política de privacidade</RouterLink>
    </p>
    <div class="cookie__actions">
      <button type="button" class="btn btn--secondary" @click="reject">Recusar</button>
      <button type="button" class="btn btn--secondary" @click="accept">Aceitar</button>
    </div>
  </div>
</template>

<script lang="ts">
import { Component, Vue, toNative } from 'vue-facing-decorator'
import { consentStore } from '../../stores/consent.store'

// Aceitar e Recusar têm o mesmo estilo de propósito (LGPD).
@Component
class CookieBanner extends Vue {
  mountedOnClient = false
  get visible() {
    return this.mountedOnClient && !consentStore.state.decided
  }
  mounted() {
    this.mountedOnClient = true
  }
  accept() {
    consentStore.accept()
  }
  reject() {
    consentStore.reject()
  }
}
export default toNative(CookieBanner)
</script>

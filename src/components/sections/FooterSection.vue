<template>
  <footer class="footer">
    <div class="container">
      <p class="footer__name" aria-hidden="true">{{ site.empresa.nome }}</p>
      <div class="footer__row">
        <p>{{ site.empresa.slogan }} · {{ site.localizacao.cidade }} e online</p>
        <p class="footer__links">
          <a
            v-if="site.contato.instagram"
            :href="site.contato.instagram"
            target="_blank"
            rel="noopener"
            >Instagram</a
          >
          <RouterLink to="/privacidade">Política de privacidade</RouterLink>
        </p>
        <p>© {{ year }} {{ site.empresa.nome }}</p>
      </div>
    </div>
  </footer>
</template>

<script lang="ts">
import { Component, Vue, toNative } from 'vue-facing-decorator'
import { contentStore } from '../../stores/content.store'

@Component
class FooterSection extends Vue {
  get site() {
    return contentStore.site
  }
  year = new Date().getFullYear()
}
export default toNative(FooterSection)
</script>

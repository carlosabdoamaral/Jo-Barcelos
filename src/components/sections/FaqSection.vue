<template>
  <section id="faq" class="section section--light">
    <div class="container narrow">
      <p class="eyebrow">Dúvidas</p>
      <h2 class="section__title">Perguntas frequentes</h2>
      <details v-for="f in site.faq" :key="f.pergunta" class="faq">
        <summary>{{ f.pergunta }}</summary>
        <p>{{ f.resposta }}</p>
      </details>
    </div>
  </section>
</template>

<script lang="ts">
import { Component, Vue, toNative } from 'vue-facing-decorator'
import { contentStore } from '../../stores/content.store'

@Component
class FaqSection extends Vue {
  get site() {
    return contentStore.site
  }
}
export default toNative(FaqSection)
</script>

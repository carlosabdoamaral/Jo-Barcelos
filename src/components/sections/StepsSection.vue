<template>
  <section v-if="passos" id="como-agendar" class="section section--alt">
    <div class="container">
      <h2 class="section__title">{{ passos.titulo }}</h2>
      <ol class="steps">
        <li v-for="(p, i) in passos.itens" :key="p.titulo" class="steps__item reveal">
          <span class="steps__num" aria-hidden="true">{{ i + 1 }}</span>
          <h3>{{ p.titulo }}</h3>
          <p>{{ p.texto }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>

<script lang="ts">
import { Component, Vue, toNative } from 'vue-facing-decorator'
import { contentStore } from '../../stores/content.store'

@Component
class StepsSection extends Vue {
  get passos() {
    return contentStore.site.passos
  }
}
export default toNative(StepsSection)
</script>

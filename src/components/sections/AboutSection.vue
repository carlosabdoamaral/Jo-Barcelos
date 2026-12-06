<template>
  <section id="sobre" class="section section--light about">
    <div class="container about__grid">
      <div class="about__head">
        <p class="eyebrow">Sobre</p>
        <h2 class="about__name">{{ site.sobre.titulo }}</h2>
        <p class="about__role">{{ site.empresa.slogan }}</p>
      </div>
      <div class="about__body reveal">
        <p class="about__text">{{ site.sobre.texto }}</p>
        <ul v-if="site.sobre.credenciais?.length" class="credentials">
          <li v-for="c in site.sobre.credenciais" :key="c">{{ c }}</li>
        </ul>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import { Component, Vue, toNative } from 'vue-facing-decorator'
import { contentStore } from '../../stores/content.store'

@Component
class AboutSection extends Vue {
  get site() {
    return contentStore.site
  }
}
export default toNative(AboutSection)
</script>

<template>
  <section id="proposta" class="section section--light">
    <div class="container">
      <h2 class="statement reveal">{{ site.proposta.titulo }}</h2>
      <ol class="pillars">
        <li
          v-for="(item, i) in site.proposta.itens"
          :key="item.titulo"
          class="pillars__item reveal"
        >
          <span class="pillars__num">{{ String(i + 1).padStart(2, '0') }}</span>
          <h3>{{ item.titulo }}</h3>
          <p>{{ item.texto }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>

<script lang="ts">
import { Component, Vue, toNative } from 'vue-facing-decorator'
import { contentStore } from '../../stores/content.store'

@Component
class ValueSection extends Vue {
  get site() {
    return contentStore.site
  }
}
export default toNative(ValueSection)
</script>

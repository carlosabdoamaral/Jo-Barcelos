<template>
  <section v-if="impacto" id="impacto" class="section section--light">
    <div class="container">
      <p v-if="impacto.eyebrow" class="eyebrow">{{ impacto.eyebrow }}</p>
      <h2 class="section__title">{{ impacto.titulo }}</h2>
      <div class="contrast">
        <div class="contrast__col reveal">
          <h3>É</h3>
          <ul>
            <li v-for="t in impacto.e" :key="t">{{ t }}</li>
          </ul>
        </div>
        <div class="contrast__col contrast__col--no reveal">
          <h3>Não é</h3>
          <ul>
            <li v-for="t in impacto.naoE" :key="t">{{ t }}</li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import { Component, Vue, toNative } from 'vue-facing-decorator'
import { contentStore } from '../../stores/content.store'

@Component
class ImpactSection extends Vue {
  get impacto() {
    return contentStore.site.impacto
  }
}
export default toNative(ImpactSection)
</script>

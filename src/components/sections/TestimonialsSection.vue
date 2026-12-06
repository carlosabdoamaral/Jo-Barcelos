<template>
  <section v-if="site.depoimentos.length" id="depoimentos" class="section">
    <div class="container">
      <h2>O que dizem os clientes</h2>
      <div class="grid">
        <BaseCard v-for="d in site.depoimentos" :key="d.autor + d.texto">
          <blockquote>
            <p>{{ d.texto }}</p>
            <footer>{{ d.autor }}</footer>
          </blockquote>
        </BaseCard>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import { Component, Vue, toNative } from 'vue-facing-decorator'
import { contentStore } from '../../stores/content.store'
import BaseCard from '../ui/BaseCard.vue'
@Component({ components: { BaseCard } })
class TestimonialsSection extends Vue {
  get site() {
    return contentStore.site
  }
}
export default toNative(TestimonialsSection)
</script>

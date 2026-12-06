<template>
  <section id="diferenciais" class="section section--alt">
    <div class="container narrow">
      <h2>Diferenciais</h2>
      <ul class="checklist">
        <li v-for="d in site.diferenciais" :key="d.texto">
          <BaseIcon name="check" :size="20" /> {{ d.texto }}
        </li>
      </ul>
    </div>
  </section>
</template>

<script lang="ts">
import { Component, Vue, toNative } from 'vue-facing-decorator'
import { contentStore } from '../../stores/content.store'
import BaseIcon from '../ui/BaseIcon.vue'
@Component({ components: { BaseIcon } })
class DifferentialsSection extends Vue {
  get site() {
    return contentStore.site
  }
}
export default toNative(DifferentialsSection)
</script>

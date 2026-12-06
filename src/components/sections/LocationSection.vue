<template>
  <section id="localizacao" class="section section--alt">
    <div class="container narrow">
      <h2>Onde estamos</h2>
      <address>
        {{ site.localizacao.endereco
        }}<span v-if="site.localizacao.bairro">, {{ site.localizacao.bairro }}</span
        ><br />
        {{ site.localizacao.cidade
        }}<span v-if="site.localizacao.uf"> - {{ site.localizacao.uf }}</span>
        <span v-if="site.localizacao.cep">, {{ site.localizacao.cep }}</span>
      </address>
      <ul v-if="site.horarios.length" class="hours">
        <li v-for="h in site.horarios" :key="h.dias">
          {{ h.dias }}: {{ h.abre }} às {{ h.fecha }}
        </li>
      </ul>
      <BaseButton
        v-if="site.localizacao.mapsUrl"
        :href="site.localizacao.mapsUrl"
        variant="secondary"
        external
        @click="onMaps"
        >Ver no mapa</BaseButton
      >
    </div>
  </section>
</template>

<script lang="ts">
import { Component, Vue, toNative } from 'vue-facing-decorator'
import { contentStore } from '../../stores/content.store'
import BaseButton from '../ui/BaseButton.vue'
import { track } from '../../services/analytics'
@Component({ components: { BaseButton } })
class LocationSection extends Vue {
  get site() {
    return contentStore.site
  }
  onMaps() {
    track('click_maps')
  }
}
export default toNative(LocationSection)
</script>

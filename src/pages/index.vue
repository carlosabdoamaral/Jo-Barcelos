<template>
  <main id="conteudo">
    <component :is="sec.component" v-for="sec in list" :key="sec.id" />
  </main>
</template>

<script lang="ts">
import { Component, Setup, Vue, toNative } from 'vue-facing-decorator'
import { useHead } from '@unhead/vue'
import { contentStore } from '../stores/content.store'
import { activeSections } from '../config/sections'
import { buildHead } from '../services/seo'

@Component
class IndexPage extends Vue {
  @Setup(() => useHead(buildHead(contentStore.site, '/')))
  head!: unknown

  get list() {
    return activeSections(contentStore.site)
  }
}
export default toNative(IndexPage)
</script>

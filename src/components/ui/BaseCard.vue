<template>
  <article class="card">
    <h3 v-if="title" class="card__title">{{ title }}</h3>
    <slot />
  </article>
</template>

<script lang="ts">
import { Component, Prop, Vue, toNative } from 'vue-facing-decorator'

@Component
class BaseCard extends Vue {
  @Prop({ default: '' }) title!: string
}
export default toNative(BaseCard)
</script>

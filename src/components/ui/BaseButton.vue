<template>
  <a
    :href="href"
    :class="['btn', `btn--${variant}`]"
    :target="external ? '_blank' : undefined"
    :rel="external ? 'noopener' : undefined"
    @click="$emit('click')"
  >
    <slot />
  </a>
</template>

<script lang="ts">
import { Component, Prop, Vue, toNative } from 'vue-facing-decorator'

@Component({ emits: ['click'] })
class BaseButton extends Vue {
  @Prop({ required: true }) href!: string
  @Prop({ default: 'primary' }) variant!: 'primary' | 'secondary'
  @Prop({ default: false }) external!: boolean
}
export default toNative(BaseButton)
</script>

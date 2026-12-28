<template>
  <article class="prose font-mono" text="left">
    <slot />
  </article>
</template>

<script setup lang="ts">
import type { Frontmatter } from 'unplugin-vue-markdown/types'

const { frontmatter } = defineProps<{ frontmatter: Frontmatter }>()
</script>

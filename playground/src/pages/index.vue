<template>
  <div class="text-[var(--colors-d)] flex h-full">
    <CodeSnippet
      :style="colors"
      class="w-1/2 text-sm line-numbers scroll-p-t-8"
      flex="basis-1/2 grow-0 shrink-0"
      overflow="x-clip y-auto"
      p="x8 b4" />
    <Panel
      class="w-1/2 text-left"
      b="l border-base"
      flex="basis-1/2 grow-0 shrink-0"
      overflow="x-clip y-auto"
      p="t6" />
  </div>
</template>

<script setup lang="ts">
const { colors } = useCodeTheme()
</script>

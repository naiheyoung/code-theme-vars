<template>
  <div :style="inlineStyle" class="flex items-center font-code text-sm" b="b border-base">
    <div
      :style="{
        ...(type === 'color' && { color: v }),
        ...(key.includes('background') && { mixBlendMode: 'plus-lighter' })
      }"
      v-text="key" />
    <input
      :style="{
        ...(type === 'color' && { color: v }),
        ...(key.includes('background') && { mixBlendMode: 'plus-lighter' })
      }"
      class="ml-auto font-code bg-transparent text-right outline-none h-9"
      type="text"
      v-model="v" />
    <input
      class="ml-4 bg-transparent w-8 h-9 border-none outline-none"
      type="color"
      v-if="type === 'color'"
      v-model="v" />
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  k: string
}>()
const v = defineModel<string>('v', { required: true })

const key = $computed(() => props.k.replace('--prism-', ''))

const NonStyleAttrs = [
  'padding',
  'margin',
  'font',
  'size',
  'height',
  'width',
  'radius',
  'decoration',
  'style',
  'scheme'
]

const type = computed(() => {
  if (NonStyleAttrs.some(i => props.k.includes(i))) return 'text'
  return 'color'
})

const inlineStyle = $computed(() => {
  const property = props.k.includes('style')
    ? 'font-style'
    : props.k.includes('decoration')
      ? 'text-decoration'
      : null

  return property ? { [property]: `var(${props.k})` } : {}
})
</script>

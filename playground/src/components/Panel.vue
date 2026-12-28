<template>
  <div>
    <div class="flex px8">
      <div class="font-geist">
        <span class="text-3xl">Code</span>
        <span class="ml" text="white 2xl">--theme-vars</span>
      </div>
      <div class="mlauto place-content-center">
        <select
          class="border-none outline-none font-geist bg-transparent cursor-pointer"
          @change="selectedLanguage">
          <option disabled selected>Language</option>
          <option value="ts">Typescript</option>
          <option value="html">HTML</option>
          <option value="css">CSS</option>
          <option value="json">JSON</option>
          <option value="java">Java</option>
          <option value="python">Python</option>
          <option value="go">Go</option>
          <option value="rust">Rust</option>
          <option value="shell">Shell</option>
          <option value="sql">SQL</option>
        </select>
        <a
          class="i-carbon:logo-github btn"
          href="https://github.com/naiheyoung/code-theme-vars"
          target="_blank"></a>
      </div>
    </div>
    <div class="keys">
      <Var class="px6" :k :key="k" v-for="(_, k) in colors" v-model:v="colors[k]" />
    </div>
  </div>
</template>

<script setup lang="ts">
const { colors } = useCodeTheme()

const selectedLanguage = (evt: Event) => {
  // @ts-ignore i know type
  document.getElementById(evt.target.value)?.scrollIntoView({
    behavior: 'smooth'
  })
}
</script>

<style scoped>
option {
  background: #1e1e1e;
  color: var(--colors-d);
}

option:disabled {
  color: rgb(var(--colors-d-rgb) / 0.45);
  cursor: not-allowed;
}
</style>

import path from 'node:path'
import Vue from '@vitejs/plugin-vue'
import UnoCSS from 'unocss/vite'
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import VueMacros from 'unplugin-vue-macros/vite'
import { VueRouterAutoImports } from 'unplugin-vue-router'
import VueRouter from 'unplugin-vue-router/vite'
import { defineConfig } from 'vite'
import Markdown from 'unplugin-vue-markdown/vite'
import prism from 'markdown-it-prism'
import attrs from 'markdown-it-attrs'

export default defineConfig({
  resolve: {
    alias: {
      '~': path.resolve(import.meta.dirname, 'src')
    }
  },
  build: {
    rollupOptions: {
      output: {
        entryFileNames: 'js/app.js',
        chunkFileNames: 'js/[name].[hash].js',
        assetFileNames: '[ext]/[name].[hash][extname]'
      }
    }
  },
  plugins: [
    VueRouter({
      extensions: ['.vue', '.md']
    }),
    VueMacros({
      defineOptions: false,
      defineModels: false,
      plugins: {
        vue: Vue({
          include: [/\.vue$/, /\.md$/],
          features: {
            propsDestructure: true
          }
        })
      }
    }),
    AutoImport({
      imports: [
        'vue',
        '@vueuse/core',
        VueRouterAutoImports,
        {
          pinia: ['defineStore', 'storeToRefs']
        }
      ],
      dts: true,
      dirs: ['./src/composables', './src/stores'],
      vueTemplate: true
    }),
    Components({
      extensions: ['vue', 'md'],
      include: [/\.vue$/, /\.vue\?vue/, /\.md$/],
      dts: true
    }),
    UnoCSS(),
    Markdown({
      headEnabled: true,
      exportFrontmatter: false,
      exposeFrontmatter: false,
      exposeExcerpt: false,
      wrapperDiv: false,
      wrapperComponent: 'ProseWrapper',
      markdownItOptions: {
        xhtmlOut: true,
        breaks: true,
        linkify: true,
        quotes: '""\'\''
      },
      markdownItSetup: md => {
        md.use(prism).use(attrs)
      }
    })
  ]
})

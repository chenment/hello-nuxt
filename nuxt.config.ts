// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  

  modules: [
    '@nuxt/ui',
    '@nuxtjs/seo',
    '@nuxt/content', // <-- Must be after @nuxtjs/seo
    '@vueuse/nuxt'
  ],
  vite: {
    plugins: [
      tailwindcss(),
    ],
  },
  css: ['~/assets/css/main.css'],
  ui: {
    fonts: false,
  },
  content: {
    experimental: { sqliteConnector: 'native' },
    build: {
      markdown: {
        toc: {
          depth: 3,
          searchDepth: 2
        },
        remarkPlugins: {
          'remark-reading-time': {}
        }
      }
    },
  },
})

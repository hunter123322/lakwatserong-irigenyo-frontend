// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
    ssr: false,
  app: {
    baseURL: '/lakwatserong-irigenyo-frontend/'
  },

  modules: [
    '@nuxtjs/sitemap',
    '@nuxtjs/robots',
    '@nuxt/image',
    '@nuxtjs/tailwindcss',
    '@pinia/nuxt'
  ],

  devtools: { enabled: true },

  tailwindcss: {
    cssPath: '~/assets/css/tailwind.css',
    viewer: false
  },

  site: {
    url: 'https://yourusername.github.io',
    name: 'Lakwatserong Irigenyo'
  },

  sitemap: {
    autoLastmod: true
  },

  robots: { robotsTxt: false },

  compatibilityDate: '2024-04-03',
})
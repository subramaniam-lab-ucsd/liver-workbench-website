// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss'],

  // Static site generation for GitHub Pages
  ssr: false,

  app: {
    // Set base URL for GitHub Pages (change 'liver-workbench-mockup' to your repo name)
    baseURL: process.env.NODE_ENV === 'production' ? '/liver-workbench-website/' : '/',
    head: {
      title: 'Liver Workbench - NIH Research Initiative',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Liver Workbench is an NIH-funded research initiative providing comprehensive liver research resources, anatomical maps, cell maps, and disease data.' },
        { name: 'keywords', content: 'liver, research, NIH, anatomy, cell map, hepatology, biomedical' }
      ],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Source+Sans+3:wght@300;400;500;600;700&display=swap' }
      ]
    }
  },

  css: ['~/assets/css/main.css']
})
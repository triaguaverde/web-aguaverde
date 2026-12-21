import tailwindcss from '@tailwindcss/vite'

const SITE_DESCRIPTION =
  'Club Triatlón Aguaverde: tu club de triatlón en Madrid desde 2004. Entrenamientos de natación, carrera y ciclismo para todos los niveles.'

export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  modules: ['@nuxt/content'],
  css: ['~/assets/css/main.css'],
  vite: {
    plugins: [tailwindcss()],
  },
  content: {
    experimental: { sqliteConnector: 'native' },
  },
  runtimeConfig: {
    public: {
      // Public calendar read through the Google Calendar API from the browser.
      // Override with NUXT_PUBLIC_GOOGLE_CALENDAR_KEY. Restrict the key by HTTP referrer in Google Cloud.
      googleCalendarKey: 'AIzaSyAEbJ6Ygtf-_siM__uSPtN6CNPBriiq3QM',
      googleCalendarId: 'triatlonaguaverde@gmail.com',
    },
  },
  app: {
    pageTransition: { name: 'page', mode: 'out-in' },
    head: {
      htmlAttrs: { lang: 'es' },
      script: [
        {
          // Hide sections before first paint so they can fade in (app/plugins/reveal.client.ts).
          // Skipped for reduced motion; undone after 4 s if the app never starts.
          innerHTML:
            "if(!matchMedia('(prefers-reduced-motion: reduce)').matches){var h=document.documentElement;h.classList.add('reveal-ready');setTimeout(function(){if(!window.__reveal)h.classList.remove('reveal-ready')},4000)}",
        },
      ],
      meta: [
        { name: 'description', content: SITE_DESCRIPTION },
        { name: 'format-detection', content: 'telephone=no' },
        { property: 'og:site_name', content: 'Triatlón Aguaverde' },
        { property: 'og:locale', content: 'es_ES' },
        { name: 'theme-color', content: '#142018' },
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'apple-touch-icon', href: '/logo.png' },
        { rel: 'alternate', type: 'text/plain', href: '/llms.txt', title: 'llms.txt' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700;800&family=Barlow:wght@400;500;600;700&display=swap',
        },
      ],
    },
  },
  // The info sections used to be separate pages: send old links to their FAQ entry
  routeRules: Object.fromEntries(
    [
      'natacion',
      'carrera',
      'entrenadores',
      'foro',
      'requisitos',
      'precios',
      'ventajas',
      'federarse',
    ].map((p) => [`/${p}`, { redirect: { to: `/info#${p}`, statusCode: 301 } }]),
  ),
  nitro: {
    prerender: {
      crawlLinks: true,
      routes: ['/', '/sitemap.xml', '/llms.txt', '/llms-full.txt'],
    },
  },
})

// Fades sections in as they reach the viewport (styles in main.css, `.reveal-ready`)
export default defineNuxtPlugin((nuxtApp) => {
  const html = document.documentElement
  if (!html.classList.contains('reveal-ready')) return
  ;(window as Window & { __reveal?: boolean }).__reveal = true

  // Anything whose top is above 90% of the screen height is shown, including sections
  // already scrolled past (e.g. after jumping to /info#hazte-socio).
  const check = () => {
    const fold = window.innerHeight * 0.9
    document.querySelectorAll('main :is(section, article):not(.is-visible)').forEach((el) => {
      if (el.getBoundingClientRect().top < fold) el.classList.add('is-visible')
    })
  }
  const checkSoon = () => {
    check()
    setTimeout(check, 100)
  }

  window.addEventListener('scroll', check, { passive: true })
  window.addEventListener('resize', check, { passive: true })
  window.addEventListener('hashchange', checkSoon)
  nuxtApp.hook('app:mounted', checkSoon)
  nuxtApp.hook('page:finish', checkSoon)
  nuxtApp.hook('page:transition:finish', checkSoon)
})

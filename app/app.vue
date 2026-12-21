<script setup lang="ts">
useHead({
  titleTemplate: (title) =>
    title ? `${title} · ${SITE_NAME}` : `${SITE_NAME} · Tu club de triatlón en Madrid`,
})

useJsonLd({
  '@graph': [
    {
      '@type': 'SportsOrganization',
      '@id': `${SITE_URL}/#club`,
      name: 'Club Triatlón Aguaverde',
      alternateName: SITE_NAME,
      url: SITE_URL,
      logo: absoluteUrl('/logo.png'),
      image: absoluteUrl(DEFAULT_OG_IMAGE),
      description: SITE_DESCRIPTION,
      sport: ['Triatlón', 'Duatlón', 'Natación', 'Atletismo', 'Ciclismo'],
      foundingDate: '2004',
      email: CONTACT_EMAIL,
      telephone: `+34 ${WHATSAPP_NUMBER}`,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Madrid',
        addressRegion: 'Comunidad de Madrid',
        addressCountry: 'ES',
      },
      areaServed: 'Madrid',
      memberOf: { '@type': 'SportsOrganization', name: 'Federación Madrileña de Triatlón' },
      sameAs: [...SOCIAL.map((s) => s.href), FORO_URL],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      inLanguage: 'es-ES',
      publisher: { '@id': `${SITE_URL}/#club` },
    },
  ],
})
</script>

<template>
  <div class="flex min-h-screen flex-col font-sans">
    <Nav />
    <main class="flex-1">
      <NuxtPage />
    </main>
    <SiteFooter />
    <ClientOnly>
      <Cookies />
    </ClientOnly>
  </div>
</template>

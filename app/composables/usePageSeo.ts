interface PageSeo {
  /** Page title; empty for the home page */
  title: string
  description: string
  image?: string
  type?: 'website' | 'article'
}

// Title, description, canonical URL and social cards for one page
export function usePageSeo(seo: MaybeRefOrGetter<PageSeo>) {
  const route = useRoute()
  const value = computed(() => toValue(seo))
  const url = computed(() => absoluteUrl(route.path === '/' ? '/' : route.path.replace(/\/$/, '')))
  const fullTitle = computed(() =>
    value.value.title
      ? `${value.value.title} · ${SITE_NAME}`
      : `${SITE_NAME} · Tu club de triatlón en Madrid`,
  )

  useSeoMeta({
    title: () => value.value.title,
    description: () => value.value.description,
    ogTitle: fullTitle,
    ogDescription: () => value.value.description,
    ogUrl: url,
    ogType: () => value.value.type ?? 'website',
    ogImage: () => absoluteUrl(value.value.image ?? DEFAULT_OG_IMAGE),
    twitterCard: 'summary_large_image',
  })
  useHead({ link: [{ rel: 'canonical', href: url }] })
}

// schema.org structured data as JSON-LD
export function useJsonLd(data: MaybeRefOrGetter<Record<string, unknown> | null | undefined>) {
  useHead({
    script: [
      {
        type: 'application/ld+json',
        innerHTML: () => {
          const d = toValue(data)
          return d
            ? JSON.stringify({ '@context': 'https://schema.org', ...d }).replace(/</g, '\\u003c')
            : ''
        },
      },
    ],
  })
}

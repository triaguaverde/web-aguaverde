<script setup lang="ts">
const route = useRoute()
const slug = route.params.slug as string

const { data: post } = await useAsyncData(`post-${slug}`, () =>
  queryCollection('posts').where('stem', '=', `posts/${slug}`).first(),
)
if (!post.value) {
  throw createError({ statusCode: 404, statusMessage: 'Noticia no encontrada', fatal: true })
}

const date = computed(() => (post.value ? postDate(post.value) : null))
const meta = computed(() => [date.value?.label, post.value?.lugar].filter(Boolean).join(', '))
const description = computed(() => {
  const text = markdownToText(post.value?.rawbody ?? '').replace(/\n/g, ' ')
  return text.length > 160 ? `${text.slice(0, 157).trimEnd()}…` : text
})

usePageSeo(() => ({
  title: post.value?.title ?? 'Noticia',
  description: description.value,
  image: post.value?.thumbnail,
  type: 'article',
}))

useJsonLd(() =>
  post.value
    ? {
        '@type': 'NewsArticle',
        headline: post.value.title,
        description: description.value,
        datePublished: date.value?.iso,
        image: post.value.thumbnail ? [absoluteUrl(post.value.thumbnail)] : undefined,
        inLanguage: 'es-ES',
        mainEntityOfPage: absoluteUrl(postPath(post.value)),
        author: { '@id': `${SITE_URL}/#club` },
        publisher: { '@id': `${SITE_URL}/#club` },
        ...(post.value.lugar
          ? { contentLocation: { '@type': 'Place', name: post.value.lugar } }
          : {}),
      }
    : null,
)
</script>

<template>
  <article v-if="post" class="bg-paper">
    <div class="wrap max-w-[1100px] py-14 md:py-24">
      <NuxtLink to="/blog" class="text-lg font-semibold text-rana hover:underline"
        >← Noticias</NuxtLink
      >
      <p v-if="meta" class="mt-10 text-lg text-ink/70">
        <time :datetime="date?.iso">{{ meta }}</time>
      </p>
      <h1 class="display mt-4 text-5xl md:text-8xl">{{ post.title }}</h1>
      <img
        v-if="post.thumbnail"
        :src="post.thumbnail"
        :alt="post.title"
        class="mt-10 w-full"
        fetchpriority="high"
      />
      <ContentRenderer :value="post" class="prose-av mt-10 max-w-3xl md:text-xl" />
    </div>
    <CtaBand />
  </article>
</template>

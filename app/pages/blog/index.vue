<script setup lang="ts">
usePageSeo({
  title: 'Noticias',
  description: 'Resultados, podios y crónicas de las competiciones del Club Triatlón Aguaverde.',
})

const { data: posts } = await useAsyncData('posts', () =>
  queryCollection('posts').order('stem', 'DESC').all(),
)
const featured = computed(() => posts.value?.[0])
const rest = computed(() => posts.value?.slice(1) ?? [])

function meta(post: { stem: string; fecha?: string | Date; lugar?: string }) {
  return [postDate(post)?.label, post.lugar].filter(Boolean).join(', ')
}
</script>

<template>
  <div class="bg-paper">
    <div class="wrap py-14 md:py-24">
      <h1 class="display text-7xl md:text-[140px]">Noticias</h1>
    </div>

    <p v-if="!featured" class="wrap pb-24 text-xl text-ink/70">Aún no hay noticias.</p>

    <article v-if="featured" class="grid bg-ink text-white md:grid-cols-[55%_1fr]">
      <img
        v-if="featured.thumbnail"
        :src="featured.thumbnail"
        :alt="featured.title"
        class="size-full max-h-[664px] object-contain"
        fetchpriority="high"
      />
      <div class="px-5 py-12 md:px-14 md:py-16">
        <p class="text-lg text-white/70">{{ meta(featured) }}</p>
        <h2 class="display mt-4 text-4xl md:text-6xl">
          <NuxtLink :to="postPath(featured)" class="hover:text-lavanda">{{
            featured.title
          }}</NuxtLink>
        </h2>
        <ContentRenderer :value="featured" class="prose-av prose-av-dark mt-6" />
      </div>
    </article>

    <div v-if="rest.length" class="wrap py-16 md:py-24">
      <article
        v-for="post in rest"
        :key="post.id"
        class="grid gap-8 border-t-2 border-ink py-12 last:border-b-2 md:grid-cols-2 md:gap-16"
      >
        <img
          v-if="post.thumbnail"
          :src="post.thumbnail"
          :alt="post.title"
          class="w-full"
          loading="lazy"
        />
        <div>
          <p class="text-lg text-ink/70">{{ meta(post) }}</p>
          <h2 class="display mt-3 text-4xl md:text-5xl">
            <NuxtLink :to="postPath(post)" class="hover:text-rana">{{ post.title }}</NuxtLink>
          </h2>
          <ContentRenderer :value="post" class="prose-av mt-5" />
        </div>
      </article>
    </div>

    <CtaBand />
  </div>
</template>

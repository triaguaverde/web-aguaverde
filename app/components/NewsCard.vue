<script setup lang="ts">
import type { PostsCollectionItem } from '@nuxt/content'

const props = defineProps<{ post: PostsCollectionItem }>()
const date = computed(() => postDate(props.post))
</script>

<template>
  <article>
    <NuxtLink :to="postPath(post)" class="group block">
      <div class="aspect-[4/3] overflow-hidden bg-paper">
        <img
          v-if="post.thumbnail"
          :src="post.thumbnail"
          :alt="post.title"
          class="size-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          loading="lazy"
        />
      </div>
      <h3 class="mt-6 text-2xl leading-snug font-bold group-hover:text-rana">{{ post.title }}</h3>
    </NuxtLink>
    <time v-if="date" :datetime="date.iso" class="mt-4 block text-lg text-ink/70">{{
      date.label
    }}</time>
  </article>
</template>

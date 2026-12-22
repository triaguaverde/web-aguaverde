<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()
const notFound = computed(() => props.error.statusCode === 404)

useHead({ title: notFound.value ? 'Página no encontrada' : 'Error' })
useSeoMeta({ robots: 'noindex' })
</script>

<template>
  <div class="flex min-h-screen flex-col font-sans">
    <Nav />
    <main class="flex-1 bg-paper">
      <div class="wrap py-20 md:py-32">
        <p class="display text-8xl text-rana md:text-[180px]">{{ error.statusCode }}</p>
        <h1 class="display mt-4 text-5xl md:text-7xl">
          {{ notFound ? 'Esta página no existe' : 'Algo ha fallado' }}
        </h1>
        <p class="mt-6 max-w-xl text-lg md:text-xl">
          {{
            notFound
              ? 'Puede que el enlace sea antiguo o que la página se haya movido.'
              : 'Inténtalo de nuevo en un momento.'
          }}
        </p>
        <div class="mt-10 flex flex-wrap gap-4">
          <button class="btn-primary" @click="clearError({ redirect: '/' })">Ir al inicio</button>
          <NuxtLink
            to="/info"
            class="btn border-2 border-ink text-ink hover:bg-ink hover:text-white"
            @click="clearError()"
            >El club</NuxtLink
          >
        </div>
      </div>
    </main>
    <SiteFooter />
  </div>
</template>
